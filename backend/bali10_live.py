"""Live pricing for the 10 new Bali packages sourced from the supplier JSON import (not the Zoho sheet).
Pricing follows the JSON's own documented formula and configuration values (configuration.starting_price_policy,
sample_margin_only, sample_fx_only, sample_tax_only): Selling price before tax = Total cost / (1 - Gross margin).
Output shape matches live_packages.py so the frontend's existing live-booking components work unchanged.
See backend/data/bali10_rates.json.
"""
import json
from datetime import date, datetime, timedelta
from pathlib import Path
from typing import List

from bookings import MIN_LEAD_DAYS, Room, ist_today, last_bookable, round10

DATA_PATH = Path(__file__).parent / 'data' / 'bali10_rates.json'
_DATA = json.loads(DATA_PATH.read_text())
PACKAGES_RAW = _DATA['packages']
HOTELS = _DATA['hotels']
SERVICES = _DATA['services']
_CONFIG = _DATA.get('configuration', {})

USD_INR = _CONFIG.get('sample_fx_only', 92.8962)
GROSS_MARGIN = _CONFIG.get('sample_margin_only', 0.20)
TAX_RATE = _CONFIG.get('sample_tax_only', 0.0)
MAX_ROOMS = 4

# Public PACKAGES-style dict: key -> {'nights': int, 'star': int} (metadata only; pricing uses PACKAGES_RAW directly).
PACKAGES = {key: {'nights': p['nights'], 'star': p['star']} for key, p in PACKAGES_RAW.items()}


def _in(d: date) -> str:
    return d.isoformat()


def _band(bands: dict, total_pax: int) -> dict:
    keys = sorted(int(k) for k in bands)
    k = max(b for b in keys if b <= total_pax) if total_pax >= keys[0] else keys[0]
    k = min(k, keys[-1]) if total_pax > keys[-1] else k
    return bands[str(k)]


def _hotel_cost(hotel_id: str, first: date, nights: int, rooms: int, children: int):
    h = HOTELS[hotel_id]
    usd = child_usd = 0.0
    for i in range(nights):
        day = first + timedelta(days=i)
        season = next((s for s in h['seasons'] if s['start'] <= _in(day) <= s['end']), None)
        if not season:
            return None
        usd += season['room_usd'] * rooms
        child_usd += season['cnb_usd'] * children
    return usd, child_usd, h['name'], h['star'], h['room']


def _stay(hotel_ids: list, first: date, nights: int, rooms: int, children: int):
    best = None
    for hid in hotel_ids:
        r = _hotel_cost(hid, first, nights, rooms, children)
        if r and (best is None or r[0] + r[1] < best[0] + best[1]):
            best = r
    return best


def _service_cost(service_id: str, checkin_departure_ok: bool, adults: int, children: int, total_pax: int):
    svc = SERVICES[service_id]
    band = _band(svc['bands'], total_pax)
    if band['adult'] is None:
        return 0.0, 0.0
    if svc['billing_unit'] == 'vehicle':
        return band['adult'], 0.0
    child_rate = band['child'] if band['child'] is not None else 0.0
    return band['adult'] * adults, child_rate * children


def price(key: str, checkin: date, rooms: List[Room]):
    """Quote for one check-in date, or None when any part has no rate."""
    pkg = PACKAGES_RAW[key]
    adults, children = sum(r.adults for r in rooms), sum(r.children for r in rooms)
    total_pax = adults + children
    usd, child_usd, hotels = 0.0, 0.0, []
    for leg in pkg['stays']:
        s = _stay(leg['hotel_ids'], checkin + timedelta(days=leg['checkin_day'] - 1), leg['nights'], len(rooms), children)
        if not s:
            return None
        usd += s[0]
        child_usd += s[1]
        hotels.append({'area': leg['destination'], 'name': s[2], 'nights': leg['nights'], 'star': s[3], 'room': s[4]})
    for day in pkg['itinerary']:
        d = checkin + timedelta(days=day['day'] - 1)
        for sid in day['service_ids']:
            svc = SERVICES[sid]
            if not (svc['valid_from'] <= _in(d) <= svc['valid_through']):
                return None
            a_usd, c_usd = _service_cost(sid, True, adults, children, total_pax)
            usd += a_usd
            child_usd += c_usd
    # Selling price before tax = Total cost / (1 - Gross margin); tax applied on top (configuration.starting_price_policy).
    cost_inr_per_adult = (usd * USD_INR) / adults
    cost_inr_per_child = child_usd * USD_INR
    adult_price = round10((cost_inr_per_adult / (1 - GROSS_MARGIN)) * (1 + TAX_RATE))
    child_price = round10((cost_inr_per_child / (1 - GROSS_MARGIN)) * (1 + TAX_RATE))
    return {'adult_price': adult_price, 'child_price': child_price, 'adults': adults, 'children': children, 'rooms': len(rooms),
            'total': adult_price * adults + child_price * children, 'sale_percent': 0, 'hotels': hotels,
            'return_date': (checkin + timedelta(days=pkg['nights'])).isoformat()}


def _rooms(raw: str) -> List[Room]:
    from fastapi import HTTPException
    try:
        rooms = [Room(adults=int(a), children=int(c)) for a, c in (p.split('-') for p in raw.split(','))]
    except ValueError:
        raise HTTPException(400, 'Rooms must look like 2-0,2-1')
    if not 1 <= len(rooms) <= MAX_ROOMS:
        raise HTTPException(400, f'Book up to {MAX_ROOMS} rooms online')
    return rooms


async def live_quote(key: str, checkin: date, rooms: List[Room]):
    return price(key, checkin, rooms)


def calendar(key: str, rooms_raw: str):
    pkg = PACKAGES_RAW[key]
    party = _rooms(rooms_raw)
    d, last, dates = ist_today() + timedelta(days=MIN_LEAD_DAYS), last_bookable(), {}
    while d <= last:
        q = price(key, d, party)
        if q:
            dates[d.isoformat()] = {'total': q['total'], 'adult': q['adult_price'], 'child': q['child_price'], 'hotels': [h['name'] for h in q['hotels']], 'stays': q['hotels']}
        d += timedelta(days=1)
    return {'product': key, 'nights': pkg['nights'], 'rooms': rooms_raw, 'dates': dates,
            'from_adult': min((x['adult'] for x in dates.values()), default=None), 'rates_read_at': datetime.now().isoformat()}
