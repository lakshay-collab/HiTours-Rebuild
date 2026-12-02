// Bookable products: a variant of an imported itinerary with every activity included and a Book now flow.
import { useEffect, useState } from 'react';
import { baliCandlelightEscapeBySlug, baliCandlelightEscapeProduct } from '../tours/baliCandlelightEscapeData';
import { baliBeachesVillasKutaUbudBySlug, baliBeachesVillasKutaUbudProduct } from '../tours/baliBeachesVillasKutaUbudData';
import { baliUbudRetreatUbudBySlug, baliUbudRetreatUbudProduct } from '../tours/baliUbudRetreatUbudData';
import { baliGrandEscapeKutaUbudSeminyakBySlug, baliGrandEscapeKutaUbudSeminyakProduct } from '../tours/baliGrandEscapeKutaUbudSeminyakData';
import { baliVillaCandlelightSeminyakBySlug, baliVillaCandlelightSeminyakProduct } from '../tours/baliVillaCandlelightSeminyakData';
import { baliCandlelightRomanceKutaBySlug, baliCandlelightRomanceKutaProduct } from '../tours/baliCandlelightRomanceKutaData';
import { baliCandlelightHoneymoonKutaUbudBySlug, baliCandlelightHoneymoonKutaUbudProduct } from '../tours/baliCandlelightHoneymoonKutaUbudData';
import { baliVillaHoneymoonUbudBySlug, baliVillaHoneymoonUbudProduct } from '../tours/baliVillaHoneymoonUbudData';
import { baliCandlelightHoneymoonKutaUbudSeminyakBySlug, baliCandlelightHoneymoonKutaUbudSeminyakProduct } from '../tours/baliCandlelightHoneymoonKutaUbudSeminyakData';
import { baliCandlelightHoneymoonSeminyakUbudBySlug, baliCandlelightHoneymoonSeminyakUbudProduct } from '../tours/baliCandlelightHoneymoonSeminyakUbudData';
import { baliHoneymoonBlissKutaR01N04S5BySlug, baliHoneymoonBlissKutaR01N04S5Product } from '../tours/baliHoneymoonBlissKutaR01N04S5Data';
import { baliCandlelightEscapeKutaR01N05S4BySlug, baliCandlelightEscapeKutaR01N05S4Product } from '../tours/baliCandlelightEscapeKutaR01N05S4Data';
import { baliRomanticEscapeKutaR01N06S4BySlug, baliRomanticEscapeKutaR01N06S4Product } from '../tours/baliRomanticEscapeKutaR01N06S4Data';
import { baliCandlelightRomanceKutaR01N06S5BySlug, baliCandlelightRomanceKutaR01N06S5Product } from '../tours/baliCandlelightRomanceKutaR01N06S5Data';
import { baliCandlelightEscapeKutaR01N07S4BySlug, baliCandlelightEscapeKutaR01N07S4Product } from '../tours/baliCandlelightEscapeKutaR01N07S4Data';
import { baliHoneymoonBlissKutaR01N07S5BySlug, baliHoneymoonBlissKutaR01N07S5Product } from '../tours/baliHoneymoonBlissKutaR01N07S5Data';
import { baliCoastalRomanceSeminyakR02N04S4BySlug, baliCoastalRomanceSeminyakR02N04S4Product } from '../tours/baliCoastalRomanceSeminyakR02N04S4Data';
import { baliSunsetRomanceSeminyakR02N04S5BySlug, baliSunsetRomanceSeminyakR02N04S5Product } from '../tours/baliSunsetRomanceSeminyakR02N04S5Data';
import { baliCoastalRomanceSeminyakR02N05S4BySlug, baliCoastalRomanceSeminyakR02N05S4Product } from '../tours/baliCoastalRomanceSeminyakR02N05S4Data';
import { baliCandlelightHoneymoonSeminyakR02N05S5BySlug, baliCandlelightHoneymoonSeminyakR02N05S5Product } from '../tours/baliCandlelightHoneymoonSeminyakR02N05S5Data';
import { baliSunsetRomanceSeminyakR02N06S5BySlug, baliSunsetRomanceSeminyakR02N06S5Product } from '../tours/baliSunsetRomanceSeminyakR02N06S5Data';
import { baliUbudRetreatUbudR03N04S4BySlug, baliUbudRetreatUbudR03N04S4Product } from '../tours/baliUbudRetreatUbudR03N04S4Data';
import { baliVillaHoneymoonUbudR03N04S5BySlug, baliVillaHoneymoonUbudR03N04S5Product } from '../tours/baliVillaHoneymoonUbudR03N04S5Data';
import { baliBeachesVillasKutaUbudR04N04S4BySlug, baliBeachesVillasKutaUbudR04N04S4Product } from '../tours/baliBeachesVillasKutaUbudR04N04S4Data';
import { baliSignatureRomanceKutaUbudR04N04S5BySlug, baliSignatureRomanceKutaUbudR04N04S5Product } from '../tours/baliSignatureRomanceKutaUbudR04N04S5Data';
import { baliSignatureRomanceKutaUbudR04N05S5BySlug, baliSignatureRomanceKutaUbudR04N05S5Product } from '../tours/baliSignatureRomanceKutaUbudR04N05S5Data';
import { baliBeachesVillasKutaUbudR04N06S4BySlug, baliBeachesVillasKutaUbudR04N06S4Product } from '../tours/baliBeachesVillasKutaUbudR04N06S4Data';
import { baliVillaCandlelightKutaUbudR04N07S4BySlug, baliVillaCandlelightKutaUbudR04N07S4Product } from '../tours/baliVillaCandlelightKutaUbudR04N07S4Data';
import { baliSignatureRomanceKutaUbudR04N07S5BySlug, baliSignatureRomanceKutaUbudR04N07S5Product } from '../tours/baliSignatureRomanceKutaUbudR04N07S5Data';
import { baliVillaEscapeUbudKutaR05N04S4BySlug, baliVillaEscapeUbudKutaR05N04S4Product } from '../tours/baliVillaEscapeUbudKutaR05N04S4Data';
import { baliVillaBlissUbudKutaR05N04S5BySlug, baliVillaBlissUbudKutaR05N04S5Product } from '../tours/baliVillaBlissUbudKutaR05N04S5Data';
import { baliVillaEscapeUbudKutaR05N05S4BySlug, baliVillaEscapeUbudKutaR05N05S4Product } from '../tours/baliVillaEscapeUbudKutaR05N05S4Data';
import { baliCandlelightHoneymoonUbudKutaR05N05S5BySlug, baliCandlelightHoneymoonUbudKutaR05N05S5Product } from '../tours/baliCandlelightHoneymoonUbudKutaR05N05S5Data';
import { baliVillaCandlelightUbudKutaR05N06S4BySlug, baliVillaCandlelightUbudKutaR05N06S4Product } from '../tours/baliVillaCandlelightUbudKutaR05N06S4Data';
import { baliVillaBlissUbudKutaR05N06S5BySlug, baliVillaBlissUbudKutaR05N06S5Product } from '../tours/baliVillaBlissUbudKutaR05N06S5Data';
import { baliVillaEscapeUbudKutaR05N07S4BySlug, baliVillaEscapeUbudKutaR05N07S4Product } from '../tours/baliVillaEscapeUbudKutaR05N07S4Data';
import { baliVillaBlissUbudKutaR05N07S5BySlug, baliVillaBlissUbudKutaR05N07S5Product } from '../tours/baliVillaBlissUbudKutaR05N07S5Data';
import { baliSunsetEscapeSeminyakUbudR06N04S4BySlug, baliSunsetEscapeSeminyakUbudR06N04S4Product } from '../tours/baliSunsetEscapeSeminyakUbudR06N04S4Data';
import { baliSunsetHoneymoonSeminyakUbudR06N04S5BySlug, baliSunsetHoneymoonSeminyakUbudR06N04S5Product } from '../tours/baliSunsetHoneymoonSeminyakUbudR06N04S5Data';
import { baliVillaCandlelightSeminyakUbudR06N05S4BySlug, baliVillaCandlelightSeminyakUbudR06N05S4Product } from '../tours/baliVillaCandlelightSeminyakUbudR06N05S4Data';
import { baliSunsetHoneymoonSeminyakUbudR06N05S5BySlug, baliSunsetHoneymoonSeminyakUbudR06N05S5Product } from '../tours/baliSunsetHoneymoonSeminyakUbudR06N05S5Data';
import { baliSunsetEscapeSeminyakUbudR06N06S4BySlug, baliSunsetEscapeSeminyakUbudR06N06S4Product } from '../tours/baliSunsetEscapeSeminyakUbudR06N06S4Data';
import { baliSunsetHoneymoonSeminyakUbudR06N06S5BySlug, baliSunsetHoneymoonSeminyakUbudR06N06S5Product } from '../tours/baliSunsetHoneymoonSeminyakUbudR06N06S5Data';
import { baliSunsetEscapeSeminyakUbudR06N07S4BySlug, baliSunsetEscapeSeminyakUbudR06N07S4Product } from '../tours/baliSunsetEscapeSeminyakUbudR06N07S4Data';
import { baliVillaRomanceUbudSeminyakR07N04S4BySlug, baliVillaRomanceUbudSeminyakR07N04S4Product } from '../tours/baliVillaRomanceUbudSeminyakR07N04S4Data';
import { baliSignatureRetreatUbudSeminyakR07N04S5BySlug, baliSignatureRetreatUbudSeminyakR07N04S5Product } from '../tours/baliSignatureRetreatUbudSeminyakR07N04S5Data';
import { baliVillaRomanceUbudSeminyakR07N05S4BySlug, baliVillaRomanceUbudSeminyakR07N05S4Product } from '../tours/baliVillaRomanceUbudSeminyakR07N05S4Data';
import { baliSignatureRetreatUbudSeminyakR07N05S5BySlug, baliSignatureRetreatUbudSeminyakR07N05S5Product } from '../tours/baliSignatureRetreatUbudSeminyakR07N05S5Data';
import { baliVillaRomanceUbudSeminyakR07N06S4BySlug, baliVillaRomanceUbudSeminyakR07N06S4Product } from '../tours/baliVillaRomanceUbudSeminyakR07N06S4Data';
import { baliCandlelightHoneymoonUbudSeminyakR07N06S5BySlug, baliCandlelightHoneymoonUbudSeminyakR07N06S5Product } from '../tours/baliCandlelightHoneymoonUbudSeminyakR07N06S5Data';
import { baliVillaCandlelightUbudSeminyakR07N07S4BySlug, baliVillaCandlelightUbudSeminyakR07N07S4Product } from '../tours/baliVillaCandlelightUbudSeminyakR07N07S4Data';
import { baliSignatureRetreatUbudSeminyakR07N07S5BySlug, baliSignatureRetreatUbudSeminyakR07N07S5Product } from '../tours/baliSignatureRetreatUbudSeminyakR07N07S5Data';
import { baliVillaCandlelightKutaUbudSeminyakR08N06S4BySlug, baliVillaCandlelightKutaUbudSeminyakR08N06S4Product } from '../tours/baliVillaCandlelightKutaUbudSeminyakR08N06S4Data';
import { baliGrandHoneymoonKutaUbudSeminyakR08N06S5BySlug, baliGrandHoneymoonKutaUbudSeminyakR08N06S5Product } from '../tours/baliGrandHoneymoonKutaUbudSeminyakR08N06S5Data';
import { baliGrandHoneymoonKutaUbudSeminyakR08N07S5BySlug, baliGrandHoneymoonKutaUbudSeminyakR08N07S5Product } from '../tours/baliGrandHoneymoonKutaUbudSeminyakR08N07S5Data';
import { baliGrandEscapeKutaUbudSeminyakR08N08S4BySlug, baliGrandEscapeKutaUbudSeminyakR08N08S4Product } from '../tours/baliGrandEscapeKutaUbudSeminyakR08N08S4Data';
import { baliVillaCandlelightKutaUbudSeminyakR08N09S4BySlug, baliVillaCandlelightKutaUbudSeminyakR08N09S4Product } from '../tours/baliVillaCandlelightKutaUbudSeminyakR08N09S4Data';
import { baliGrandHoneymoonKutaUbudSeminyakR08N09S5BySlug, baliGrandHoneymoonKutaUbudSeminyakR08N09S5Product } from '../tours/baliGrandHoneymoonKutaUbudSeminyakR08N09S5Data';
import { baliTropicalRomanceSeminyakUbudKutaR09N06S4BySlug, baliTropicalRomanceSeminyakUbudKutaR09N06S4Product } from '../tours/baliTropicalRomanceSeminyakUbudKutaR09N06S4Data';
import { baliGrandRomanceSeminyakUbudKutaR09N06S5BySlug, baliGrandRomanceSeminyakUbudKutaR09N06S5Product } from '../tours/baliGrandRomanceSeminyakUbudKutaR09N06S5Data';
import { baliTropicalRomanceSeminyakUbudKutaR09N07S4BySlug, baliTropicalRomanceSeminyakUbudKutaR09N07S4Product } from '../tours/baliTropicalRomanceSeminyakUbudKutaR09N07S4Data';
import { baliCandlelightHoneymoonSeminyakUbudKutaR09N07S5BySlug, baliCandlelightHoneymoonSeminyakUbudKutaR09N07S5Product } from '../tours/baliCandlelightHoneymoonSeminyakUbudKutaR09N07S5Data';
import { baliVillaCandlelightSeminyakUbudKutaR09N08S4BySlug, baliVillaCandlelightSeminyakUbudKutaR09N08S4Product } from '../tours/baliVillaCandlelightSeminyakUbudKutaR09N08S4Data';
import { baliGrandRomanceSeminyakUbudKutaR09N08S5BySlug, baliGrandRomanceSeminyakUbudKutaR09N08S5Product } from '../tours/baliGrandRomanceSeminyakUbudKutaR09N08S5Data';
import { baliTropicalRomanceSeminyakUbudKutaR09N09S4BySlug, baliTropicalRomanceSeminyakUbudKutaR09N09S4Product } from '../tours/baliTropicalRomanceSeminyakUbudKutaR09N09S4Data';
import { baliGrandRomanceSeminyakUbudKutaR09N09S5BySlug, baliGrandRomanceSeminyakUbudKutaR09N09S5Product } from '../tours/baliGrandRomanceSeminyakUbudKutaR09N09S5Data';
import { baliGiliRomanceKutaGiliKutaR10N05S4BySlug, baliGiliRomanceKutaGiliKutaR10N05S4Product } from '../tours/baliGiliRomanceKutaGiliKutaR10N05S4Data';
import { baliGiliHoneymoonKutaGiliKutaR10N05S5BySlug, baliGiliHoneymoonKutaGiliKutaR10N05S5Product } from '../tours/baliGiliHoneymoonKutaGiliKutaR10N05S5Data';
import { baliGiliRomanceKutaGiliKutaR10N06S4BySlug, baliGiliRomanceKutaGiliKutaR10N06S4Product } from '../tours/baliGiliRomanceKutaGiliKutaR10N06S4Data';
import { baliCandlelightHoneymoonKutaGiliKutaR10N06S5BySlug, baliCandlelightHoneymoonKutaGiliKutaR10N06S5Product } from '../tours/baliCandlelightHoneymoonKutaGiliKutaR10N06S5Data';
import { baliIslandCandlelightKutaGiliKutaR10N07S4BySlug, baliIslandCandlelightKutaGiliKutaR10N07S4Product } from '../tours/baliIslandCandlelightKutaGiliKutaR10N07S4Data';
import { baliGiliHoneymoonKutaGiliKutaR10N07S5BySlug, baliGiliHoneymoonKutaGiliKutaR10N07S5Product } from '../tours/baliGiliHoneymoonKutaGiliKutaR10N07S5Data';
import { baliGiliRomanceKutaGiliKutaR10N08S4BySlug, baliGiliRomanceKutaGiliKutaR10N08S4Product } from '../tours/baliGiliRomanceKutaGiliKutaR10N08S4Data';
import { baliGiliHoneymoonKutaGiliKutaR10N08S5BySlug, baliGiliHoneymoonKutaGiliKutaR10N08S5Product } from '../tours/baliGiliHoneymoonKutaGiliKutaR10N08S5Data';
import { baliGiliEscapeSeminyakGiliSeminyakR11N05S4BySlug, baliGiliEscapeSeminyakGiliSeminyakR11N05S4Product } from '../tours/baliGiliEscapeSeminyakGiliSeminyakR11N05S4Data';
import { baliGiliBlissSeminyakGiliSeminyakR11N05S5BySlug, baliGiliBlissSeminyakGiliSeminyakR11N05S5Product } from '../tours/baliGiliBlissSeminyakGiliSeminyakR11N05S5Data';
import { baliIslandCandlelightSeminyakGiliSeminyakR11N06S4BySlug, baliIslandCandlelightSeminyakGiliSeminyakR11N06S4Product } from '../tours/baliIslandCandlelightSeminyakGiliSeminyakR11N06S4Data';
import { baliGiliBlissSeminyakGiliSeminyakR11N06S5BySlug, baliGiliBlissSeminyakGiliSeminyakR11N06S5Product } from '../tours/baliGiliBlissSeminyakGiliSeminyakR11N06S5Data';
import { baliGiliEscapeSeminyakGiliSeminyakR11N07S4BySlug, baliGiliEscapeSeminyakGiliSeminyakR11N07S4Product } from '../tours/baliGiliEscapeSeminyakGiliSeminyakR11N07S4Data';
import { baliGiliBlissSeminyakGiliSeminyakR11N07S5BySlug, baliGiliBlissSeminyakGiliSeminyakR11N07S5Product } from '../tours/baliGiliBlissSeminyakGiliSeminyakR11N07S5Data';
import { baliGiliEscapeSeminyakGiliSeminyakR11N08S4BySlug, baliGiliEscapeSeminyakGiliSeminyakR11N08S4Product } from '../tours/baliGiliEscapeSeminyakGiliSeminyakR11N08S4Data';
import { baliCandlelightHoneymoonSeminyakGiliSeminyakR11N08S5BySlug, baliCandlelightHoneymoonSeminyakGiliSeminyakR11N08S5Product } from '../tours/baliCandlelightHoneymoonSeminyakGiliSeminyakR11N08S5Data';
import { baliIslandRomanceKutaGiliSeminyakR12N05S4BySlug, baliIslandRomanceKutaGiliSeminyakR12N05S4Product } from '../tours/baliIslandRomanceKutaGiliSeminyakR12N05S4Data';
import { baliIslandHoneymoonKutaGiliSeminyakR12N05S5BySlug, baliIslandHoneymoonKutaGiliSeminyakR12N05S5Product } from '../tours/baliIslandHoneymoonKutaGiliSeminyakR12N05S5Data';
import { baliIslandRomanceKutaGiliSeminyakR12N06S4BySlug, baliIslandRomanceKutaGiliSeminyakR12N06S4Product } from '../tours/baliIslandRomanceKutaGiliSeminyakR12N06S4Data';
import { baliIslandHoneymoonKutaGiliSeminyakR12N06S5BySlug, baliIslandHoneymoonKutaGiliSeminyakR12N06S5Product } from '../tours/baliIslandHoneymoonKutaGiliSeminyakR12N06S5Data';
import { baliIslandRomanceKutaGiliSeminyakR12N07S4BySlug, baliIslandRomanceKutaGiliSeminyakR12N07S4Product } from '../tours/baliIslandRomanceKutaGiliSeminyakR12N07S4Data';
import { baliCandlelightHoneymoonKutaGiliSeminyakR12N07S5BySlug, baliCandlelightHoneymoonKutaGiliSeminyakR12N07S5Product } from '../tours/baliCandlelightHoneymoonKutaGiliSeminyakR12N07S5Data';
import { baliIslandCandlelightKutaGiliSeminyakR12N08S4BySlug, baliIslandCandlelightKutaGiliSeminyakR12N08S4Product } from '../tours/baliIslandCandlelightKutaGiliSeminyakR12N08S4Data';
import { baliIslandHoneymoonKutaGiliSeminyakR12N08S5BySlug, baliIslandHoneymoonKutaGiliSeminyakR12N08S5Product } from '../tours/baliIslandHoneymoonKutaGiliSeminyakR12N08S5Data';
import { baliIslandEscapeSeminyakGiliKutaR13N05S4BySlug, baliIslandEscapeSeminyakGiliKutaR13N05S4Product } from '../tours/baliIslandEscapeSeminyakGiliKutaR13N05S4Data';
import { baliIslandRetreatSeminyakGiliKutaR13N05S5BySlug, baliIslandRetreatSeminyakGiliKutaR13N05S5Product } from '../tours/baliIslandRetreatSeminyakGiliKutaR13N05S5Data';
import { baliIslandEscapeSeminyakGiliKutaR13N06S4BySlug, baliIslandEscapeSeminyakGiliKutaR13N06S4Product } from '../tours/baliIslandEscapeSeminyakGiliKutaR13N06S4Data';
import { baliCandlelightHoneymoonSeminyakGiliKutaR13N06S5BySlug, baliCandlelightHoneymoonSeminyakGiliKutaR13N06S5Product } from '../tours/baliCandlelightHoneymoonSeminyakGiliKutaR13N06S5Data';
import { baliIslandCandlelightSeminyakGiliKutaR13N07S4BySlug, baliIslandCandlelightSeminyakGiliKutaR13N07S4Product } from '../tours/baliIslandCandlelightSeminyakGiliKutaR13N07S4Data';
import { baliIslandRetreatSeminyakGiliKutaR13N07S5BySlug, baliIslandRetreatSeminyakGiliKutaR13N07S5Product } from '../tours/baliIslandRetreatSeminyakGiliKutaR13N07S5Data';
import { baliIslandEscapeSeminyakGiliKutaR13N08S4BySlug, baliIslandEscapeSeminyakGiliKutaR13N08S4Product } from '../tours/baliIslandEscapeSeminyakGiliKutaR13N08S4Data';
import { baliIslandRetreatSeminyakGiliKutaR13N08S5BySlug, baliIslandRetreatSeminyakGiliKutaR13N08S5Product } from '../tours/baliIslandRetreatSeminyakGiliKutaR13N08S5Data';
import { baliIslandBlissUbudGiliKutaR14N06S4BySlug, baliIslandBlissUbudGiliKutaR14N06S4Product } from '../tours/baliIslandBlissUbudGiliKutaR14N06S4Data';
import { baliIslandRomanceUbudGiliKutaR14N06S5BySlug, baliIslandRomanceUbudGiliKutaR14N06S5Product } from '../tours/baliIslandRomanceUbudGiliKutaR14N06S5Data';
import { baliIslandBlissUbudGiliKutaR14N07S4BySlug, baliIslandBlissUbudGiliKutaR14N07S4Product } from '../tours/baliIslandBlissUbudGiliKutaR14N07S4Data';
import { baliIslandRomanceUbudGiliKutaR14N07S5BySlug, baliIslandRomanceUbudGiliKutaR14N07S5Product } from '../tours/baliIslandRomanceUbudGiliKutaR14N07S5Data';
import { baliIslandBlissUbudGiliKutaR14N08S4BySlug, baliIslandBlissUbudGiliKutaR14N08S4Product } from '../tours/baliIslandBlissUbudGiliKutaR14N08S4Data';
import { baliCandlelightHoneymoonUbudGiliKutaR14N08S5BySlug, baliCandlelightHoneymoonUbudGiliKutaR14N08S5Product } from '../tours/baliCandlelightHoneymoonUbudGiliKutaR14N08S5Data';
import { baliIslandCandlelightUbudGiliKutaR14N09S4BySlug, baliIslandCandlelightUbudGiliKutaR14N09S4Product } from '../tours/baliIslandCandlelightUbudGiliKutaR14N09S4Data';
import { baliIslandRomanceUbudGiliKutaR14N09S5BySlug, baliIslandRomanceUbudGiliKutaR14N09S5Product } from '../tours/baliIslandRomanceUbudGiliKutaR14N09S5Data';
import { baliTropicalEscapeUbudGiliSeminyakR15N06S4BySlug, baliTropicalEscapeUbudGiliSeminyakR15N06S4Product } from '../tours/baliTropicalEscapeUbudGiliSeminyakR15N06S4Data';
import { baliVillaIslandsUbudGiliSeminyakR15N06S5BySlug, baliVillaIslandsUbudGiliSeminyakR15N06S5Product } from '../tours/baliVillaIslandsUbudGiliSeminyakR15N06S5Data';
import { baliTropicalEscapeUbudGiliSeminyakR15N07S4BySlug, baliTropicalEscapeUbudGiliSeminyakR15N07S4Product } from '../tours/baliTropicalEscapeUbudGiliSeminyakR15N07S4Data';
import { baliCandlelightHoneymoonUbudGiliSeminyakR15N07S5BySlug, baliCandlelightHoneymoonUbudGiliSeminyakR15N07S5Product } from '../tours/baliCandlelightHoneymoonUbudGiliSeminyakR15N07S5Data';
import { baliIslandCandlelightUbudGiliSeminyakR15N08S4BySlug, baliIslandCandlelightUbudGiliSeminyakR15N08S4Product } from '../tours/baliIslandCandlelightUbudGiliSeminyakR15N08S4Data';
import { baliVillaIslandsUbudGiliSeminyakR15N08S5BySlug, baliVillaIslandsUbudGiliSeminyakR15N08S5Product } from '../tours/baliVillaIslandsUbudGiliSeminyakR15N08S5Data';
import { baliTropicalEscapeUbudGiliSeminyakR15N09S4BySlug, baliTropicalEscapeUbudGiliSeminyakR15N09S4Product } from '../tours/baliTropicalEscapeUbudGiliSeminyakR15N09S4Data';
import { baliVillaIslandsUbudGiliSeminyakR15N09S5BySlug, baliVillaIslandsUbudGiliSeminyakR15N09S5Product } from '../tours/baliVillaIslandsUbudGiliSeminyakR15N09S5Data';
import { baliIslandCandlelightUbudKutaGiliKutaR16N07S4BySlug, baliIslandCandlelightUbudKutaGiliKutaR16N07S4Product } from '../tours/baliIslandCandlelightUbudKutaGiliKutaR16N07S4Data';
import { baliGrandIslandRomanceUbudKutaGiliKutaR16N07S5BySlug, baliGrandIslandRomanceUbudKutaGiliKutaR16N07S5Product } from '../tours/baliGrandIslandRomanceUbudKutaGiliKutaR16N07S5Data';
import { baliGrandIslandEscapeUbudKutaGiliKutaR16N08S4BySlug, baliGrandIslandEscapeUbudKutaGiliKutaR16N08S4Product } from '../tours/baliGrandIslandEscapeUbudKutaGiliKutaR16N08S4Data';
import { baliGrandIslandRomanceUbudKutaGiliKutaR16N08S5BySlug, baliGrandIslandRomanceUbudKutaGiliKutaR16N08S5Product } from '../tours/baliGrandIslandRomanceUbudKutaGiliKutaR16N08S5Data';
import { baliGrandIslandEscapeUbudKutaGiliKutaR16N09S4BySlug, baliGrandIslandEscapeUbudKutaGiliKutaR16N09S4Product } from '../tours/baliGrandIslandEscapeUbudKutaGiliKutaR16N09S4Data';
import { baliCandlelightHoneymoonUbudKutaGiliKutaR16N09S5BySlug, baliCandlelightHoneymoonUbudKutaGiliKutaR16N09S5Product } from '../tours/baliCandlelightHoneymoonUbudKutaGiliKutaR16N09S5Data';
import { baliIslandCandlelightUbudKutaGiliKutaR16N10S4BySlug, baliIslandCandlelightUbudKutaGiliKutaR16N10S4Product } from '../tours/baliIslandCandlelightUbudKutaGiliKutaR16N10S4Data';
import { baliGrandIslandRomanceUbudKutaGiliKutaR16N10S5BySlug, baliGrandIslandRomanceUbudKutaGiliKutaR16N10S5Product } from '../tours/baliGrandIslandRomanceUbudKutaGiliKutaR16N10S5Data';
import { baliIslandHideawayUbudKutaGiliSeminyakR17N07S4BySlug, baliIslandHideawayUbudKutaGiliSeminyakR17N07S4Product } from '../tours/baliIslandHideawayUbudKutaGiliSeminyakR17N07S4Data';
import { baliGrandIslandHoneymoonUbudKutaGiliSeminyakR17N07S5BySlug, baliGrandIslandHoneymoonUbudKutaGiliSeminyakR17N07S5Product } from '../tours/baliGrandIslandHoneymoonUbudKutaGiliSeminyakR17N07S5Data';
import { baliIslandHideawayUbudKutaGiliSeminyakR17N08S4BySlug, baliIslandHideawayUbudKutaGiliSeminyakR17N08S4Product } from '../tours/baliIslandHideawayUbudKutaGiliSeminyakR17N08S4Data';
import { baliCandlelightHoneymoonUbudKutaGiliSeminyakR17N08S5BySlug, baliCandlelightHoneymoonUbudKutaGiliSeminyakR17N08S5Product } from '../tours/baliCandlelightHoneymoonUbudKutaGiliSeminyakR17N08S5Data';
import { baliIslandCandlelightUbudKutaGiliSeminyakR17N09S4BySlug, baliIslandCandlelightUbudKutaGiliSeminyakR17N09S4Product } from '../tours/baliIslandCandlelightUbudKutaGiliSeminyakR17N09S4Data';
import { baliGrandIslandHoneymoonUbudKutaGiliSeminyakR17N09S5BySlug, baliGrandIslandHoneymoonUbudKutaGiliSeminyakR17N09S5Product } from '../tours/baliGrandIslandHoneymoonUbudKutaGiliSeminyakR17N09S5Data';
import { baliIslandHideawayUbudKutaGiliSeminyakR17N10S4BySlug, baliIslandHideawayUbudKutaGiliSeminyakR17N10S4Product } from '../tours/baliIslandHideawayUbudKutaGiliSeminyakR17N10S4Data';
import { baliGrandIslandHoneymoonUbudKutaGiliSeminyakR17N10S5BySlug, baliGrandIslandHoneymoonUbudKutaGiliSeminyakR17N10S5Product } from '../tours/baliGrandIslandHoneymoonUbudKutaGiliSeminyakR17N10S5Data';
import { fullyLoadedSriLankaYalaSafariBySlug, fullyLoadedSriLankaYalaSafariProduct } from '../tours/fullyLoadedSriLankaYalaSafariData';
import { salePrice } from '../sale';

export const CHILD_FACTOR = 0.7;
export const ROOM_MAX = { adults: 2, children: 1 };
export const MIN_LEAD_DAYS = 10;
export const MAX_MONTHS_AHEAD = 4;
// Example blackout (sold out / no departures) dates; mirrored in backend/bookings.py
export const BLACKOUT = ['2026-12-24', '2026-12-25', '2026-12-31', '2027-01-01', '2027-01-26', '2027-03-04', '2027-03-05'];

const round10 = (n) => Math.round(n / 10) * 10;
export const adultPrice = (base) => salePrice(round10(base));
export const childPrice = (base) => round10(adultPrice(base) * CHILD_FACTOR);

// Live packages: prices per check-in date come from the API (read from the supplier rate sheets).
const API = process.env.REACT_APP_BACKEND_URL;
const LIVE = {};
const LIVE_PENDING = {};
const LIVE_DATES = {};
export const liveCalendar = (key, rooms) => LIVE[`${key}|${encodeRooms(rooms)}`] || null;
export const loadLive = (key, rooms) => {
  const k = `${key}|${encodeRooms(rooms)}`;
  if (!LIVE_PENDING[k]) {
    LIVE_PENDING[k] = fetch(`${API}/api/live-packages/${key}/calendar?rooms=${encodeRooms(rooms)}`)
      .then((r) => { if (!r.ok) throw new Error('prices'); return r.json(); })
      .then((j) => { LIVE[k] = j; LIVE_DATES[key] = j.dates; return j; })
      .catch((e) => { delete LIVE_PENDING[k]; throw e; });
  }
  return LIVE_PENDING[k];
};
export const useLive = (product, rooms) => {
  const key = product?.live;
  const roomsKey = encodeRooms(rooms);
  const [, bump] = useState(0);
  useEffect(() => {
    if (!key) return undefined;
    let on = true;
    loadLive(key, decodeRooms(roomsKey)).then(() => on && bump((n) => n + 1)).catch(() => on && bump((n) => n + 1));
    return () => { on = false; };
  }, [key, roomsKey]);
  return key ? liveCalendar(key, rooms) : null;
};

export const quote = (product, d, rooms) => {
  if (product.live) {
    const cal = liveCalendar(product.live, rooms);
    const row = (d && cal?.dates[toISO(d)]) || null;
    const any = cal ? Object.values(cal.dates)[0] : null;
    const adults = rooms.reduce((n, r) => n + r.adults, 0);
    const children = rooms.reduce((n, r) => n + r.children, 0);
    return { adultPrice: row?.adult ?? cal?.from_adult ?? 0, childPrice: row?.child ?? any?.child ?? 0, adults, children, rooms: rooms.length, total: row?.total ?? 0, live: true, loading: !cal, hotels: row?.hotels };
  }
  const pp = adultPrice(product.base);
  const cp = childPrice(product.base);
  const adults = rooms.reduce((n, r) => n + r.adults, 0);
  const children = rooms.reduce((n, r) => n + r.children, 0);
  return { adultPrice: pp, childPrice: cp, adults, children, rooms: rooms.length, total: adults * pp + children * cp };
};

export const toISO = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const fromISO = (s) => { const [y, m, d] = (s || '').split('-').map(Number); return y && m && d ? new Date(y, m - 1, d) : null; };
export const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
export const startOfToday = () => { const t = new Date(); t.setHours(0, 0, 0, 0); return t; };
export const firstBookable = () => addDays(startOfToday(), MIN_LEAD_DAYS);
export const lastBookable = () => { const t = startOfToday(); return new Date(t.getFullYear(), t.getMonth() + MAX_MONTHS_AHEAD + 1, 0); };
export const isBlackout = (d) => BLACKOUT.includes(toISO(d));
export const isBookable = (d, product) => (product?.live
  ? d >= firstBookable() && !!LIVE_DATES[product.live]?.[toISO(d)]
  : d >= firstBookable() && d <= lastBookable() && !isBlackout(d));
export const fmtDate = (d, opts = { day: 'numeric', month: 'short', year: 'numeric' }) => d.toLocaleDateString('en-GB', opts);
export const DEPOSIT_MIN_DAYS = 60;
export const daysUntil = (d) => Math.round((d - startOfToday()) / 86400000);
export const readVerified = () => { try { return JSON.parse(localStorage.getItem('ht_verified')); } catch (e) { return null; } };
export const fmtInr = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;
export const encodeRooms = (rooms) => rooms.map((r) => `${r.adults}-${r.children}`).join(',');
export const decodeRooms = (s) => {
  const rooms = (s || '').split(',').map((p) => p.split('-').map(Number)).filter(([a]) => a >= 1).map(([a, c]) => ({ adults: Math.min(a, 2), children: Math.min(c || 0, 1) }));
  return rooms.length ? rooms : [{ adults: 2, children: 0 }];
};

const stripOptional = (s) => (typeof s === 'string' ? s.replace(/(^|\n)Optional: (\w)/g, (_, pre, c) => pre + c.toUpperCase()) : s);
const deepIncluded = (v) => {
  if (Array.isArray(v)) return v.map(deepIncluded);
  if (v && typeof v === 'object') {
    const out = {};
    for (const [k, val] of Object.entries(v)) out[k] = k === 'optional' ? false : deepIncluded(val);
    return out;
  }
  return stripOptional(v);
};

const makeBookable = (bySlug, product, key, opts = {}) => {
  const destination = opts.destination || 'Sri Lanka';
  const src = Object.values(bySlug)[0];
  const data = deepIncluded(src);
  data.detail.slug = `book/${key}`;
  data.detail.bookable = { key, datesPath: `/asia/book/${key}/dates`, label: 'Book now' };
  data.detail.ctaHref = `/asia/book/${key}/dates`;
  data.detail.price = round10(src.detail.price);
  data.detail.live = opts.live;
  data.detail.glance = undefined;
  data.crumbs = [...data.crumbs.slice(0, -1), { label: src.detail.shortTitle || src.detail.title }];
  const hotels = data.route.stops.map((s) => ({ similar: s.accommodation.similar || [], name: s.accommodation.name, description: s.accommodation.description, image: s.accommodation.images?.[0], dayLabel: s.dayLabel, city: s.name }));
  const included = data.route.stops.flatMap((s) => s.activities.map((a) => ({ day: a.day, name: a.name, description: a.description, image: a.image, includes: a.includes })));
  const transfers = [];
  data.route.stops.forEach((s) => {
    let day = s.dayLabel;
    s.bullets.forEach((raw) => {
      const b = raw.replace(/^[a-z]+::/, '');
      if (b.startsWith('__day__')) { day = b.slice(7).split(' · ')[0]; return; }
      if (/transfer|drive|safari jeep|4x4|by car|by train|by boat/i.test(b)) transfers.push({ day, text: b.replace(/^Breakfast,? (and|then) (a )?/i, '').replace(/^([a-z])/, (c) => c.toUpperCase()) });
    });
  });
  const dayNum = (label) => Number((label.match(/\d+/) || [0])[0]);
  const stopDays = data.route.stops.map((s) => { const m = s.dayLabel.match(/(\d+)(?: to (\d+))?/); return [Number(m[1]), Number(m[2] || m[1])]; });
  const totalDays = Number(src.detail.days.match(/(\d+) days?/)[1]);
  const dayPlan = Array.from({ length: totalDays }, (_, i) => {
    const d = i + 1;
    const si = stopDays.findIndex(([a, b]) => d >= a && d <= b);
    const stop = si >= 0 ? data.route.stops[si] : null;
    const bullets = stop ? stop.bullets : [];
    let cur = stop ? stopDays[si][0] : d;
    const own = bullets.filter((b) => { if (b.startsWith('__day__')) { cur = dayNum(b.slice(7)); return false; } return cur === d; });
    const title = (bullets.find((b) => b.startsWith('__day__') && dayNum(b.slice(7)) === d) || '').slice(7).split(' · ')[1] || (stop ? stop.name : '');
    const last = d === totalDays;
    return {
      day: d, title, city: stop?.name,
      hotel: last ? null : hotels[si] || null,
      experiences: included.filter((a) => a.day === d).map((a) => a.name),
      transfers: own.filter((b) => /transfer|drive|safari jeep|4x4|by car|by train|by boat/i.test(b)).map((b) => b.replace(/^Breakfast,? (and|then) (a )?/i, '').replace(/^([a-z])/, (c) => c.toUpperCase())),
    };
  });
  return {
    key, title: src.detail.title, shortTitle: src.detail.shortTitle || src.detail.title, mealsList: src.detail.meals || [], transferDetails: src.detail.transferDetails, vehicles: src.detail.vehicles, mealsByDay: src.detail.mealsByDay, mealsNote: src.detail.mealsNote, glance: src.glance, base: src.detail.price, nights: Number(src.detail.days.match(/(\d+) nights/)[1]),
    days: Number(src.detail.days.match(/^(\d+) days/)[1]), image: src.detail.gallery[0], alt: src.detail.alt, destination, live: opts.live, listingPath: opts.listingPath || '/asia/sri-lanka', arrival: opts.arrival || 'Colombo',
    fixedDiscountPercent: opts.fixedDiscountPercent || src.detail.fixedDiscountPercent,
    detailPath: `/asia/book/${key}`, datesPath: `/asia/book/${key}/dates`, checkoutPath: `/asia/book/${key}/checkout`,
    hotels, included, transfers, dayPlan, meals: src.detail.services.find(([l]) => /meals/.test(l))?.[0], transport: src.detail.transport,
    counts: { hotels: src.detail.stats.hotels, meals: Number((src.detail.services.find(([l]) => /meals/.test(l))?.[0] || '0').split(' ')[0]), activities: src.detail.stats.activities, transfers: src.detail.stats.transfers, ...(src.detail.stats.tickets ? { tickets: src.detail.stats.tickets } : {}) },
    tags: src.detail.tags, routeCities: src.detail.routeCities, data, product,
  };
};

import { baliKutaUbudLiveBySlug, baliKutaUbudLiveProduct } from '../tours/baliKutaUbudLiveData';
import { baliRomanticEscapeKutaR01N02S4BySlug, baliRomanticEscapeKutaR01N02S4Product } from '../tours/baliRomanticEscapeKutaR01N02S4Data';
import { baliHoneymoonBlissKutaR01N02S5BySlug, baliHoneymoonBlissKutaR01N02S5Product } from '../tours/baliHoneymoonBlissKutaR01N02S5Data';
import { baliRomanticEscapeKutaR01N03S4BySlug, baliRomanticEscapeKutaR01N03S4Product } from '../tours/baliRomanticEscapeKutaR01N03S4Data';
import { baliCandlelightRomanceKutaR01N03S5BySlug, baliCandlelightRomanceKutaR01N03S5Product } from '../tours/baliCandlelightRomanceKutaR01N03S5Data';
import { baliCoastalRomanceSeminyakR02N02S4BySlug, baliCoastalRomanceSeminyakR02N02S4Product } from '../tours/baliCoastalRomanceSeminyakR02N02S4Data';
import { baliSunsetRomanceSeminyakR02N02S5BySlug, baliSunsetRomanceSeminyakR02N02S5Product } from '../tours/baliSunsetRomanceSeminyakR02N02S5Data';
import { baliVillaCandlelightSeminyakR02N03S4BySlug, baliVillaCandlelightSeminyakR02N03S4Product } from '../tours/baliVillaCandlelightSeminyakR02N03S4Data';
import { baliSunsetRomanceSeminyakR02N03S5BySlug, baliSunsetRomanceSeminyakR02N03S5Product } from '../tours/baliSunsetRomanceSeminyakR02N03S5Data';
import { baliUbudRetreatUbudR03N02S4BySlug, baliUbudRetreatUbudR03N02S4Product } from '../tours/baliUbudRetreatUbudR03N02S4Data';
import { baliVillaHoneymoonUbudR03N02S5BySlug, baliVillaHoneymoonUbudR03N02S5Product } from '../tours/baliVillaHoneymoonUbudR03N02S5Data';
import { baliUbudRetreatUbudR03N03S4BySlug, baliUbudRetreatUbudR03N03S4Product } from '../tours/baliUbudRetreatUbudR03N03S4Data';
import { baliVillaHoneymoonUbudR03N03S5BySlug, baliVillaHoneymoonUbudR03N03S5Product } from '../tours/baliVillaHoneymoonUbudR03N03S5Data';
export const BOOKABLE = {
  'fully-loaded-sri-lanka': makeBookable(fullyLoadedSriLankaYalaSafariBySlug, fullyLoadedSriLankaYalaSafariProduct, 'fully-loaded-sri-lanka'),
  'bali-candlelight-escape-r01-04-4s': makeBookable(baliCandlelightEscapeBySlug, baliCandlelightEscapeProduct, 'bali-candlelight-escape-r01-04-4s', { destination: 'Bali', live: 'bali-candlelight-escape-r01-04-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-beaches-villas-r04-05-4s': makeBookable(baliBeachesVillasKutaUbudBySlug, baliBeachesVillasKutaUbudProduct, 'bali-beaches-villas-r04-05-4s', { destination: 'Bali', live: 'bali-beaches-villas-r04-05-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-ubud-retreat-r03-05-4s': makeBookable(baliUbudRetreatUbudBySlug, baliUbudRetreatUbudProduct, 'bali-ubud-retreat-r03-05-4s', { destination: 'Bali', live: 'bali-ubud-retreat-r03-05-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-grand-escape-r08-07-4s': makeBookable(baliGrandEscapeKutaUbudSeminyakBySlug, baliGrandEscapeKutaUbudSeminyakProduct, 'bali-grand-escape-r08-07-4s', { destination: 'Bali', live: 'bali-grand-escape-r08-07-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-villa-candlelight-r02-06-4s': makeBookable(baliVillaCandlelightSeminyakBySlug, baliVillaCandlelightSeminyakProduct, 'bali-villa-candlelight-r02-06-4s', { destination: 'Bali', live: 'bali-villa-candlelight-r02-06-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-candlelight-romance-r01-05-5s': makeBookable(baliCandlelightRomanceKutaBySlug, baliCandlelightRomanceKutaProduct, 'bali-candlelight-romance-r01-05-5s', { destination: 'Bali', live: 'bali-candlelight-romance-r01-05-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-candlelight-honeymoon-r04-06-5s': makeBookable(baliCandlelightHoneymoonKutaUbudBySlug, baliCandlelightHoneymoonKutaUbudProduct, 'bali-candlelight-honeymoon-r04-06-5s', { destination: 'Bali', live: 'bali-candlelight-honeymoon-r04-06-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-villa-honeymoon-r03-05-5s': makeBookable(baliVillaHoneymoonUbudBySlug, baliVillaHoneymoonUbudProduct, 'bali-villa-honeymoon-r03-05-5s', { destination: 'Bali', live: 'bali-villa-honeymoon-r03-05-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-candlelight-honeymoon-r08-08-5s': makeBookable(baliCandlelightHoneymoonKutaUbudSeminyakBySlug, baliCandlelightHoneymoonKutaUbudSeminyakProduct, 'bali-candlelight-honeymoon-r08-08-5s', { destination: 'Bali', live: 'bali-candlelight-honeymoon-r08-08-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-candlelight-honeymoon-r06-07-5s': makeBookable(baliCandlelightHoneymoonSeminyakUbudBySlug, baliCandlelightHoneymoonSeminyakUbudProduct, 'bali-candlelight-honeymoon-r06-07-5s', { destination: 'Bali', live: 'bali-candlelight-honeymoon-r06-07-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-honeymoon-bliss-r01-04-5s': makeBookable(baliHoneymoonBlissKutaR01N04S5BySlug, baliHoneymoonBlissKutaR01N04S5Product, 'bali-honeymoon-bliss-r01-04-5s', { destination: 'Bali', live: 'bali-honeymoon-bliss-r01-04-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-candlelight-escape-r01-05-4s': makeBookable(baliCandlelightEscapeKutaR01N05S4BySlug, baliCandlelightEscapeKutaR01N05S4Product, 'bali-candlelight-escape-r01-05-4s', { destination: 'Bali', live: 'bali-candlelight-escape-r01-05-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-romantic-escape-r01-06-4s': makeBookable(baliRomanticEscapeKutaR01N06S4BySlug, baliRomanticEscapeKutaR01N06S4Product, 'bali-romantic-escape-r01-06-4s', { destination: 'Bali', live: 'bali-romantic-escape-r01-06-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-candlelight-romance-r01-06-5s': makeBookable(baliCandlelightRomanceKutaR01N06S5BySlug, baliCandlelightRomanceKutaR01N06S5Product, 'bali-candlelight-romance-r01-06-5s', { destination: 'Bali', live: 'bali-candlelight-romance-r01-06-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-candlelight-escape-r01-07-4s': makeBookable(baliCandlelightEscapeKutaR01N07S4BySlug, baliCandlelightEscapeKutaR01N07S4Product, 'bali-candlelight-escape-r01-07-4s', { destination: 'Bali', live: 'bali-candlelight-escape-r01-07-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-honeymoon-bliss-r01-07-5s': makeBookable(baliHoneymoonBlissKutaR01N07S5BySlug, baliHoneymoonBlissKutaR01N07S5Product, 'bali-honeymoon-bliss-r01-07-5s', { destination: 'Bali', live: 'bali-honeymoon-bliss-r01-07-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-coastal-romance-r02-04-4s': makeBookable(baliCoastalRomanceSeminyakR02N04S4BySlug, baliCoastalRomanceSeminyakR02N04S4Product, 'bali-coastal-romance-r02-04-4s', { destination: 'Bali', live: 'bali-coastal-romance-r02-04-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-sunset-romance-r02-04-5s': makeBookable(baliSunsetRomanceSeminyakR02N04S5BySlug, baliSunsetRomanceSeminyakR02N04S5Product, 'bali-sunset-romance-r02-04-5s', { destination: 'Bali', live: 'bali-sunset-romance-r02-04-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-coastal-romance-r02-05-4s': makeBookable(baliCoastalRomanceSeminyakR02N05S4BySlug, baliCoastalRomanceSeminyakR02N05S4Product, 'bali-coastal-romance-r02-05-4s', { destination: 'Bali', live: 'bali-coastal-romance-r02-05-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-candlelight-honeymoon-r02-05-5s': makeBookable(baliCandlelightHoneymoonSeminyakR02N05S5BySlug, baliCandlelightHoneymoonSeminyakR02N05S5Product, 'bali-candlelight-honeymoon-r02-05-5s', { destination: 'Bali', live: 'bali-candlelight-honeymoon-r02-05-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-sunset-romance-r02-06-5s': makeBookable(baliSunsetRomanceSeminyakR02N06S5BySlug, baliSunsetRomanceSeminyakR02N06S5Product, 'bali-sunset-romance-r02-06-5s', { destination: 'Bali', live: 'bali-sunset-romance-r02-06-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-ubud-retreat-r03-04-4s': makeBookable(baliUbudRetreatUbudR03N04S4BySlug, baliUbudRetreatUbudR03N04S4Product, 'bali-ubud-retreat-r03-04-4s', { destination: 'Bali', live: 'bali-ubud-retreat-r03-04-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-villa-honeymoon-r03-04-5s': makeBookable(baliVillaHoneymoonUbudR03N04S5BySlug, baliVillaHoneymoonUbudR03N04S5Product, 'bali-villa-honeymoon-r03-04-5s', { destination: 'Bali', live: 'bali-villa-honeymoon-r03-04-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-beaches-villas-r04-04-4s': makeBookable(baliBeachesVillasKutaUbudR04N04S4BySlug, baliBeachesVillasKutaUbudR04N04S4Product, 'bali-beaches-villas-r04-04-4s', { destination: 'Bali', live: 'bali-beaches-villas-r04-04-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-signature-romance-r04-04-5s': makeBookable(baliSignatureRomanceKutaUbudR04N04S5BySlug, baliSignatureRomanceKutaUbudR04N04S5Product, 'bali-signature-romance-r04-04-5s', { destination: 'Bali', live: 'bali-signature-romance-r04-04-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-signature-romance-r04-05-5s': makeBookable(baliSignatureRomanceKutaUbudR04N05S5BySlug, baliSignatureRomanceKutaUbudR04N05S5Product, 'bali-signature-romance-r04-05-5s', { destination: 'Bali', live: 'bali-signature-romance-r04-05-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-beaches-villas-r04-06-4s': makeBookable(baliBeachesVillasKutaUbudR04N06S4BySlug, baliBeachesVillasKutaUbudR04N06S4Product, 'bali-beaches-villas-r04-06-4s', { destination: 'Bali', live: 'bali-beaches-villas-r04-06-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-villa-candlelight-r04-07-4s': makeBookable(baliVillaCandlelightKutaUbudR04N07S4BySlug, baliVillaCandlelightKutaUbudR04N07S4Product, 'bali-villa-candlelight-r04-07-4s', { destination: 'Bali', live: 'bali-villa-candlelight-r04-07-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-signature-romance-r04-07-5s': makeBookable(baliSignatureRomanceKutaUbudR04N07S5BySlug, baliSignatureRomanceKutaUbudR04N07S5Product, 'bali-signature-romance-r04-07-5s', { destination: 'Bali', live: 'bali-signature-romance-r04-07-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-villa-escape-r05-04-4s': makeBookable(baliVillaEscapeUbudKutaR05N04S4BySlug, baliVillaEscapeUbudKutaR05N04S4Product, 'bali-villa-escape-r05-04-4s', { destination: 'Bali', live: 'bali-villa-escape-r05-04-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-villa-bliss-r05-04-5s': makeBookable(baliVillaBlissUbudKutaR05N04S5BySlug, baliVillaBlissUbudKutaR05N04S5Product, 'bali-villa-bliss-r05-04-5s', { destination: 'Bali', live: 'bali-villa-bliss-r05-04-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-villa-escape-r05-05-4s': makeBookable(baliVillaEscapeUbudKutaR05N05S4BySlug, baliVillaEscapeUbudKutaR05N05S4Product, 'bali-villa-escape-r05-05-4s', { destination: 'Bali', live: 'bali-villa-escape-r05-05-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-candlelight-honeymoon-r05-05-5s': makeBookable(baliCandlelightHoneymoonUbudKutaR05N05S5BySlug, baliCandlelightHoneymoonUbudKutaR05N05S5Product, 'bali-candlelight-honeymoon-r05-05-5s', { destination: 'Bali', live: 'bali-candlelight-honeymoon-r05-05-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-villa-candlelight-r05-06-4s': makeBookable(baliVillaCandlelightUbudKutaR05N06S4BySlug, baliVillaCandlelightUbudKutaR05N06S4Product, 'bali-villa-candlelight-r05-06-4s', { destination: 'Bali', live: 'bali-villa-candlelight-r05-06-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-villa-bliss-r05-06-5s': makeBookable(baliVillaBlissUbudKutaR05N06S5BySlug, baliVillaBlissUbudKutaR05N06S5Product, 'bali-villa-bliss-r05-06-5s', { destination: 'Bali', live: 'bali-villa-bliss-r05-06-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-villa-escape-r05-07-4s': makeBookable(baliVillaEscapeUbudKutaR05N07S4BySlug, baliVillaEscapeUbudKutaR05N07S4Product, 'bali-villa-escape-r05-07-4s', { destination: 'Bali', live: 'bali-villa-escape-r05-07-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-villa-bliss-r05-07-5s': makeBookable(baliVillaBlissUbudKutaR05N07S5BySlug, baliVillaBlissUbudKutaR05N07S5Product, 'bali-villa-bliss-r05-07-5s', { destination: 'Bali', live: 'bali-villa-bliss-r05-07-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-sunset-escape-r06-04-4s': makeBookable(baliSunsetEscapeSeminyakUbudR06N04S4BySlug, baliSunsetEscapeSeminyakUbudR06N04S4Product, 'bali-sunset-escape-r06-04-4s', { destination: 'Bali', live: 'bali-sunset-escape-r06-04-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-sunset-honeymoon-r06-04-5s': makeBookable(baliSunsetHoneymoonSeminyakUbudR06N04S5BySlug, baliSunsetHoneymoonSeminyakUbudR06N04S5Product, 'bali-sunset-honeymoon-r06-04-5s', { destination: 'Bali', live: 'bali-sunset-honeymoon-r06-04-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-villa-candlelight-r06-05-4s': makeBookable(baliVillaCandlelightSeminyakUbudR06N05S4BySlug, baliVillaCandlelightSeminyakUbudR06N05S4Product, 'bali-villa-candlelight-r06-05-4s', { destination: 'Bali', live: 'bali-villa-candlelight-r06-05-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-sunset-honeymoon-r06-05-5s': makeBookable(baliSunsetHoneymoonSeminyakUbudR06N05S5BySlug, baliSunsetHoneymoonSeminyakUbudR06N05S5Product, 'bali-sunset-honeymoon-r06-05-5s', { destination: 'Bali', live: 'bali-sunset-honeymoon-r06-05-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-sunset-escape-r06-06-4s': makeBookable(baliSunsetEscapeSeminyakUbudR06N06S4BySlug, baliSunsetEscapeSeminyakUbudR06N06S4Product, 'bali-sunset-escape-r06-06-4s', { destination: 'Bali', live: 'bali-sunset-escape-r06-06-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-sunset-honeymoon-r06-06-5s': makeBookable(baliSunsetHoneymoonSeminyakUbudR06N06S5BySlug, baliSunsetHoneymoonSeminyakUbudR06N06S5Product, 'bali-sunset-honeymoon-r06-06-5s', { destination: 'Bali', live: 'bali-sunset-honeymoon-r06-06-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-sunset-escape-r06-07-4s': makeBookable(baliSunsetEscapeSeminyakUbudR06N07S4BySlug, baliSunsetEscapeSeminyakUbudR06N07S4Product, 'bali-sunset-escape-r06-07-4s', { destination: 'Bali', live: 'bali-sunset-escape-r06-07-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-villa-romance-r07-04-4s': makeBookable(baliVillaRomanceUbudSeminyakR07N04S4BySlug, baliVillaRomanceUbudSeminyakR07N04S4Product, 'bali-villa-romance-r07-04-4s', { destination: 'Bali', live: 'bali-villa-romance-r07-04-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-signature-retreat-r07-04-5s': makeBookable(baliSignatureRetreatUbudSeminyakR07N04S5BySlug, baliSignatureRetreatUbudSeminyakR07N04S5Product, 'bali-signature-retreat-r07-04-5s', { destination: 'Bali', live: 'bali-signature-retreat-r07-04-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-villa-romance-r07-05-4s': makeBookable(baliVillaRomanceUbudSeminyakR07N05S4BySlug, baliVillaRomanceUbudSeminyakR07N05S4Product, 'bali-villa-romance-r07-05-4s', { destination: 'Bali', live: 'bali-villa-romance-r07-05-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-signature-retreat-r07-05-5s': makeBookable(baliSignatureRetreatUbudSeminyakR07N05S5BySlug, baliSignatureRetreatUbudSeminyakR07N05S5Product, 'bali-signature-retreat-r07-05-5s', { destination: 'Bali', live: 'bali-signature-retreat-r07-05-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-villa-romance-r07-06-4s': makeBookable(baliVillaRomanceUbudSeminyakR07N06S4BySlug, baliVillaRomanceUbudSeminyakR07N06S4Product, 'bali-villa-romance-r07-06-4s', { destination: 'Bali', live: 'bali-villa-romance-r07-06-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-candlelight-honeymoon-r07-06-5s': makeBookable(baliCandlelightHoneymoonUbudSeminyakR07N06S5BySlug, baliCandlelightHoneymoonUbudSeminyakR07N06S5Product, 'bali-candlelight-honeymoon-r07-06-5s', { destination: 'Bali', live: 'bali-candlelight-honeymoon-r07-06-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-villa-candlelight-r07-07-4s': makeBookable(baliVillaCandlelightUbudSeminyakR07N07S4BySlug, baliVillaCandlelightUbudSeminyakR07N07S4Product, 'bali-villa-candlelight-r07-07-4s', { destination: 'Bali', live: 'bali-villa-candlelight-r07-07-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-signature-retreat-r07-07-5s': makeBookable(baliSignatureRetreatUbudSeminyakR07N07S5BySlug, baliSignatureRetreatUbudSeminyakR07N07S5Product, 'bali-signature-retreat-r07-07-5s', { destination: 'Bali', live: 'bali-signature-retreat-r07-07-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-villa-candlelight-r08-06-4s': makeBookable(baliVillaCandlelightKutaUbudSeminyakR08N06S4BySlug, baliVillaCandlelightKutaUbudSeminyakR08N06S4Product, 'bali-villa-candlelight-r08-06-4s', { destination: 'Bali', live: 'bali-villa-candlelight-r08-06-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-grand-honeymoon-r08-06-5s': makeBookable(baliGrandHoneymoonKutaUbudSeminyakR08N06S5BySlug, baliGrandHoneymoonKutaUbudSeminyakR08N06S5Product, 'bali-grand-honeymoon-r08-06-5s', { destination: 'Bali', live: 'bali-grand-honeymoon-r08-06-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-grand-honeymoon-r08-07-5s': makeBookable(baliGrandHoneymoonKutaUbudSeminyakR08N07S5BySlug, baliGrandHoneymoonKutaUbudSeminyakR08N07S5Product, 'bali-grand-honeymoon-r08-07-5s', { destination: 'Bali', live: 'bali-grand-honeymoon-r08-07-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-grand-escape-r08-08-4s': makeBookable(baliGrandEscapeKutaUbudSeminyakR08N08S4BySlug, baliGrandEscapeKutaUbudSeminyakR08N08S4Product, 'bali-grand-escape-r08-08-4s', { destination: 'Bali', live: 'bali-grand-escape-r08-08-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-villa-candlelight-r08-09-4s': makeBookable(baliVillaCandlelightKutaUbudSeminyakR08N09S4BySlug, baliVillaCandlelightKutaUbudSeminyakR08N09S4Product, 'bali-villa-candlelight-r08-09-4s', { destination: 'Bali', live: 'bali-villa-candlelight-r08-09-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-grand-honeymoon-r08-09-5s': makeBookable(baliGrandHoneymoonKutaUbudSeminyakR08N09S5BySlug, baliGrandHoneymoonKutaUbudSeminyakR08N09S5Product, 'bali-grand-honeymoon-r08-09-5s', { destination: 'Bali', live: 'bali-grand-honeymoon-r08-09-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-tropical-romance-r09-06-4s': makeBookable(baliTropicalRomanceSeminyakUbudKutaR09N06S4BySlug, baliTropicalRomanceSeminyakUbudKutaR09N06S4Product, 'bali-tropical-romance-r09-06-4s', { destination: 'Bali', live: 'bali-tropical-romance-r09-06-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-grand-romance-r09-06-5s': makeBookable(baliGrandRomanceSeminyakUbudKutaR09N06S5BySlug, baliGrandRomanceSeminyakUbudKutaR09N06S5Product, 'bali-grand-romance-r09-06-5s', { destination: 'Bali', live: 'bali-grand-romance-r09-06-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-tropical-romance-r09-07-4s': makeBookable(baliTropicalRomanceSeminyakUbudKutaR09N07S4BySlug, baliTropicalRomanceSeminyakUbudKutaR09N07S4Product, 'bali-tropical-romance-r09-07-4s', { destination: 'Bali', live: 'bali-tropical-romance-r09-07-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-candlelight-honeymoon-r09-07-5s': makeBookable(baliCandlelightHoneymoonSeminyakUbudKutaR09N07S5BySlug, baliCandlelightHoneymoonSeminyakUbudKutaR09N07S5Product, 'bali-candlelight-honeymoon-r09-07-5s', { destination: 'Bali', live: 'bali-candlelight-honeymoon-r09-07-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-villa-candlelight-r09-08-4s': makeBookable(baliVillaCandlelightSeminyakUbudKutaR09N08S4BySlug, baliVillaCandlelightSeminyakUbudKutaR09N08S4Product, 'bali-villa-candlelight-r09-08-4s', { destination: 'Bali', live: 'bali-villa-candlelight-r09-08-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-grand-romance-r09-08-5s': makeBookable(baliGrandRomanceSeminyakUbudKutaR09N08S5BySlug, baliGrandRomanceSeminyakUbudKutaR09N08S5Product, 'bali-grand-romance-r09-08-5s', { destination: 'Bali', live: 'bali-grand-romance-r09-08-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-tropical-romance-r09-09-4s': makeBookable(baliTropicalRomanceSeminyakUbudKutaR09N09S4BySlug, baliTropicalRomanceSeminyakUbudKutaR09N09S4Product, 'bali-tropical-romance-r09-09-4s', { destination: 'Bali', live: 'bali-tropical-romance-r09-09-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-grand-romance-r09-09-5s': makeBookable(baliGrandRomanceSeminyakUbudKutaR09N09S5BySlug, baliGrandRomanceSeminyakUbudKutaR09N09S5Product, 'bali-grand-romance-r09-09-5s', { destination: 'Bali', live: 'bali-grand-romance-r09-09-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-gili-romance-r10-05-4s': makeBookable(baliGiliRomanceKutaGiliKutaR10N05S4BySlug, baliGiliRomanceKutaGiliKutaR10N05S4Product, 'bali-gili-romance-r10-05-4s', { destination: 'Bali', live: 'bali-gili-romance-r10-05-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-gili-honeymoon-r10-05-5s': makeBookable(baliGiliHoneymoonKutaGiliKutaR10N05S5BySlug, baliGiliHoneymoonKutaGiliKutaR10N05S5Product, 'bali-gili-honeymoon-r10-05-5s', { destination: 'Bali', live: 'bali-gili-honeymoon-r10-05-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-gili-romance-r10-06-4s': makeBookable(baliGiliRomanceKutaGiliKutaR10N06S4BySlug, baliGiliRomanceKutaGiliKutaR10N06S4Product, 'bali-gili-romance-r10-06-4s', { destination: 'Bali', live: 'bali-gili-romance-r10-06-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-candlelight-honeymoon-r10-06-5s': makeBookable(baliCandlelightHoneymoonKutaGiliKutaR10N06S5BySlug, baliCandlelightHoneymoonKutaGiliKutaR10N06S5Product, 'bali-candlelight-honeymoon-r10-06-5s', { destination: 'Bali', live: 'bali-candlelight-honeymoon-r10-06-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-island-candlelight-r10-07-4s': makeBookable(baliIslandCandlelightKutaGiliKutaR10N07S4BySlug, baliIslandCandlelightKutaGiliKutaR10N07S4Product, 'bali-island-candlelight-r10-07-4s', { destination: 'Bali', live: 'bali-island-candlelight-r10-07-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-gili-honeymoon-r10-07-5s': makeBookable(baliGiliHoneymoonKutaGiliKutaR10N07S5BySlug, baliGiliHoneymoonKutaGiliKutaR10N07S5Product, 'bali-gili-honeymoon-r10-07-5s', { destination: 'Bali', live: 'bali-gili-honeymoon-r10-07-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-gili-romance-r10-08-4s': makeBookable(baliGiliRomanceKutaGiliKutaR10N08S4BySlug, baliGiliRomanceKutaGiliKutaR10N08S4Product, 'bali-gili-romance-r10-08-4s', { destination: 'Bali', live: 'bali-gili-romance-r10-08-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-gili-honeymoon-r10-08-5s': makeBookable(baliGiliHoneymoonKutaGiliKutaR10N08S5BySlug, baliGiliHoneymoonKutaGiliKutaR10N08S5Product, 'bali-gili-honeymoon-r10-08-5s', { destination: 'Bali', live: 'bali-gili-honeymoon-r10-08-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-gili-escape-r11-05-4s': makeBookable(baliGiliEscapeSeminyakGiliSeminyakR11N05S4BySlug, baliGiliEscapeSeminyakGiliSeminyakR11N05S4Product, 'bali-gili-escape-r11-05-4s', { destination: 'Bali', live: 'bali-gili-escape-r11-05-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-gili-bliss-r11-05-5s': makeBookable(baliGiliBlissSeminyakGiliSeminyakR11N05S5BySlug, baliGiliBlissSeminyakGiliSeminyakR11N05S5Product, 'bali-gili-bliss-r11-05-5s', { destination: 'Bali', live: 'bali-gili-bliss-r11-05-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-island-candlelight-r11-06-4s': makeBookable(baliIslandCandlelightSeminyakGiliSeminyakR11N06S4BySlug, baliIslandCandlelightSeminyakGiliSeminyakR11N06S4Product, 'bali-island-candlelight-r11-06-4s', { destination: 'Bali', live: 'bali-island-candlelight-r11-06-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-gili-bliss-r11-06-5s': makeBookable(baliGiliBlissSeminyakGiliSeminyakR11N06S5BySlug, baliGiliBlissSeminyakGiliSeminyakR11N06S5Product, 'bali-gili-bliss-r11-06-5s', { destination: 'Bali', live: 'bali-gili-bliss-r11-06-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-gili-escape-r11-07-4s': makeBookable(baliGiliEscapeSeminyakGiliSeminyakR11N07S4BySlug, baliGiliEscapeSeminyakGiliSeminyakR11N07S4Product, 'bali-gili-escape-r11-07-4s', { destination: 'Bali', live: 'bali-gili-escape-r11-07-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-gili-bliss-r11-07-5s': makeBookable(baliGiliBlissSeminyakGiliSeminyakR11N07S5BySlug, baliGiliBlissSeminyakGiliSeminyakR11N07S5Product, 'bali-gili-bliss-r11-07-5s', { destination: 'Bali', live: 'bali-gili-bliss-r11-07-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-gili-escape-r11-08-4s': makeBookable(baliGiliEscapeSeminyakGiliSeminyakR11N08S4BySlug, baliGiliEscapeSeminyakGiliSeminyakR11N08S4Product, 'bali-gili-escape-r11-08-4s', { destination: 'Bali', live: 'bali-gili-escape-r11-08-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-candlelight-honeymoon-r11-08-5s': makeBookable(baliCandlelightHoneymoonSeminyakGiliSeminyakR11N08S5BySlug, baliCandlelightHoneymoonSeminyakGiliSeminyakR11N08S5Product, 'bali-candlelight-honeymoon-r11-08-5s', { destination: 'Bali', live: 'bali-candlelight-honeymoon-r11-08-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-island-romance-r12-05-4s': makeBookable(baliIslandRomanceKutaGiliSeminyakR12N05S4BySlug, baliIslandRomanceKutaGiliSeminyakR12N05S4Product, 'bali-island-romance-r12-05-4s', { destination: 'Bali', live: 'bali-island-romance-r12-05-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-island-honeymoon-r12-05-5s': makeBookable(baliIslandHoneymoonKutaGiliSeminyakR12N05S5BySlug, baliIslandHoneymoonKutaGiliSeminyakR12N05S5Product, 'bali-island-honeymoon-r12-05-5s', { destination: 'Bali', live: 'bali-island-honeymoon-r12-05-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-island-romance-r12-06-4s': makeBookable(baliIslandRomanceKutaGiliSeminyakR12N06S4BySlug, baliIslandRomanceKutaGiliSeminyakR12N06S4Product, 'bali-island-romance-r12-06-4s', { destination: 'Bali', live: 'bali-island-romance-r12-06-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-island-honeymoon-r12-06-5s': makeBookable(baliIslandHoneymoonKutaGiliSeminyakR12N06S5BySlug, baliIslandHoneymoonKutaGiliSeminyakR12N06S5Product, 'bali-island-honeymoon-r12-06-5s', { destination: 'Bali', live: 'bali-island-honeymoon-r12-06-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-island-romance-r12-07-4s': makeBookable(baliIslandRomanceKutaGiliSeminyakR12N07S4BySlug, baliIslandRomanceKutaGiliSeminyakR12N07S4Product, 'bali-island-romance-r12-07-4s', { destination: 'Bali', live: 'bali-island-romance-r12-07-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-candlelight-honeymoon-r12-07-5s': makeBookable(baliCandlelightHoneymoonKutaGiliSeminyakR12N07S5BySlug, baliCandlelightHoneymoonKutaGiliSeminyakR12N07S5Product, 'bali-candlelight-honeymoon-r12-07-5s', { destination: 'Bali', live: 'bali-candlelight-honeymoon-r12-07-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-island-candlelight-r12-08-4s': makeBookable(baliIslandCandlelightKutaGiliSeminyakR12N08S4BySlug, baliIslandCandlelightKutaGiliSeminyakR12N08S4Product, 'bali-island-candlelight-r12-08-4s', { destination: 'Bali', live: 'bali-island-candlelight-r12-08-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-island-honeymoon-r12-08-5s': makeBookable(baliIslandHoneymoonKutaGiliSeminyakR12N08S5BySlug, baliIslandHoneymoonKutaGiliSeminyakR12N08S5Product, 'bali-island-honeymoon-r12-08-5s', { destination: 'Bali', live: 'bali-island-honeymoon-r12-08-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-island-escape-r13-05-4s': makeBookable(baliIslandEscapeSeminyakGiliKutaR13N05S4BySlug, baliIslandEscapeSeminyakGiliKutaR13N05S4Product, 'bali-island-escape-r13-05-4s', { destination: 'Bali', live: 'bali-island-escape-r13-05-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-island-retreat-r13-05-5s': makeBookable(baliIslandRetreatSeminyakGiliKutaR13N05S5BySlug, baliIslandRetreatSeminyakGiliKutaR13N05S5Product, 'bali-island-retreat-r13-05-5s', { destination: 'Bali', live: 'bali-island-retreat-r13-05-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-island-escape-r13-06-4s': makeBookable(baliIslandEscapeSeminyakGiliKutaR13N06S4BySlug, baliIslandEscapeSeminyakGiliKutaR13N06S4Product, 'bali-island-escape-r13-06-4s', { destination: 'Bali', live: 'bali-island-escape-r13-06-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-candlelight-honeymoon-r13-06-5s': makeBookable(baliCandlelightHoneymoonSeminyakGiliKutaR13N06S5BySlug, baliCandlelightHoneymoonSeminyakGiliKutaR13N06S5Product, 'bali-candlelight-honeymoon-r13-06-5s', { destination: 'Bali', live: 'bali-candlelight-honeymoon-r13-06-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-island-candlelight-r13-07-4s': makeBookable(baliIslandCandlelightSeminyakGiliKutaR13N07S4BySlug, baliIslandCandlelightSeminyakGiliKutaR13N07S4Product, 'bali-island-candlelight-r13-07-4s', { destination: 'Bali', live: 'bali-island-candlelight-r13-07-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-island-retreat-r13-07-5s': makeBookable(baliIslandRetreatSeminyakGiliKutaR13N07S5BySlug, baliIslandRetreatSeminyakGiliKutaR13N07S5Product, 'bali-island-retreat-r13-07-5s', { destination: 'Bali', live: 'bali-island-retreat-r13-07-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-island-escape-r13-08-4s': makeBookable(baliIslandEscapeSeminyakGiliKutaR13N08S4BySlug, baliIslandEscapeSeminyakGiliKutaR13N08S4Product, 'bali-island-escape-r13-08-4s', { destination: 'Bali', live: 'bali-island-escape-r13-08-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-island-retreat-r13-08-5s': makeBookable(baliIslandRetreatSeminyakGiliKutaR13N08S5BySlug, baliIslandRetreatSeminyakGiliKutaR13N08S5Product, 'bali-island-retreat-r13-08-5s', { destination: 'Bali', live: 'bali-island-retreat-r13-08-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-island-bliss-r14-06-4s': makeBookable(baliIslandBlissUbudGiliKutaR14N06S4BySlug, baliIslandBlissUbudGiliKutaR14N06S4Product, 'bali-island-bliss-r14-06-4s', { destination: 'Bali', live: 'bali-island-bliss-r14-06-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-island-romance-r14-06-5s': makeBookable(baliIslandRomanceUbudGiliKutaR14N06S5BySlug, baliIslandRomanceUbudGiliKutaR14N06S5Product, 'bali-island-romance-r14-06-5s', { destination: 'Bali', live: 'bali-island-romance-r14-06-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-island-bliss-r14-07-4s': makeBookable(baliIslandBlissUbudGiliKutaR14N07S4BySlug, baliIslandBlissUbudGiliKutaR14N07S4Product, 'bali-island-bliss-r14-07-4s', { destination: 'Bali', live: 'bali-island-bliss-r14-07-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-island-romance-r14-07-5s': makeBookable(baliIslandRomanceUbudGiliKutaR14N07S5BySlug, baliIslandRomanceUbudGiliKutaR14N07S5Product, 'bali-island-romance-r14-07-5s', { destination: 'Bali', live: 'bali-island-romance-r14-07-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-island-bliss-r14-08-4s': makeBookable(baliIslandBlissUbudGiliKutaR14N08S4BySlug, baliIslandBlissUbudGiliKutaR14N08S4Product, 'bali-island-bliss-r14-08-4s', { destination: 'Bali', live: 'bali-island-bliss-r14-08-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-candlelight-honeymoon-r14-08-5s': makeBookable(baliCandlelightHoneymoonUbudGiliKutaR14N08S5BySlug, baliCandlelightHoneymoonUbudGiliKutaR14N08S5Product, 'bali-candlelight-honeymoon-r14-08-5s', { destination: 'Bali', live: 'bali-candlelight-honeymoon-r14-08-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-island-candlelight-r14-09-4s': makeBookable(baliIslandCandlelightUbudGiliKutaR14N09S4BySlug, baliIslandCandlelightUbudGiliKutaR14N09S4Product, 'bali-island-candlelight-r14-09-4s', { destination: 'Bali', live: 'bali-island-candlelight-r14-09-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-island-romance-r14-09-5s': makeBookable(baliIslandRomanceUbudGiliKutaR14N09S5BySlug, baliIslandRomanceUbudGiliKutaR14N09S5Product, 'bali-island-romance-r14-09-5s', { destination: 'Bali', live: 'bali-island-romance-r14-09-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-tropical-escape-r15-06-4s': makeBookable(baliTropicalEscapeUbudGiliSeminyakR15N06S4BySlug, baliTropicalEscapeUbudGiliSeminyakR15N06S4Product, 'bali-tropical-escape-r15-06-4s', { destination: 'Bali', live: 'bali-tropical-escape-r15-06-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-villa-islands-r15-06-5s': makeBookable(baliVillaIslandsUbudGiliSeminyakR15N06S5BySlug, baliVillaIslandsUbudGiliSeminyakR15N06S5Product, 'bali-villa-islands-r15-06-5s', { destination: 'Bali', live: 'bali-villa-islands-r15-06-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-tropical-escape-r15-07-4s': makeBookable(baliTropicalEscapeUbudGiliSeminyakR15N07S4BySlug, baliTropicalEscapeUbudGiliSeminyakR15N07S4Product, 'bali-tropical-escape-r15-07-4s', { destination: 'Bali', live: 'bali-tropical-escape-r15-07-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-candlelight-honeymoon-r15-07-5s': makeBookable(baliCandlelightHoneymoonUbudGiliSeminyakR15N07S5BySlug, baliCandlelightHoneymoonUbudGiliSeminyakR15N07S5Product, 'bali-candlelight-honeymoon-r15-07-5s', { destination: 'Bali', live: 'bali-candlelight-honeymoon-r15-07-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-island-candlelight-r15-08-4s': makeBookable(baliIslandCandlelightUbudGiliSeminyakR15N08S4BySlug, baliIslandCandlelightUbudGiliSeminyakR15N08S4Product, 'bali-island-candlelight-r15-08-4s', { destination: 'Bali', live: 'bali-island-candlelight-r15-08-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-villa-islands-r15-08-5s': makeBookable(baliVillaIslandsUbudGiliSeminyakR15N08S5BySlug, baliVillaIslandsUbudGiliSeminyakR15N08S5Product, 'bali-villa-islands-r15-08-5s', { destination: 'Bali', live: 'bali-villa-islands-r15-08-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-tropical-escape-r15-09-4s': makeBookable(baliTropicalEscapeUbudGiliSeminyakR15N09S4BySlug, baliTropicalEscapeUbudGiliSeminyakR15N09S4Product, 'bali-tropical-escape-r15-09-4s', { destination: 'Bali', live: 'bali-tropical-escape-r15-09-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-villa-islands-r15-09-5s': makeBookable(baliVillaIslandsUbudGiliSeminyakR15N09S5BySlug, baliVillaIslandsUbudGiliSeminyakR15N09S5Product, 'bali-villa-islands-r15-09-5s', { destination: 'Bali', live: 'bali-villa-islands-r15-09-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-island-candlelight-r16-07-4s': makeBookable(baliIslandCandlelightUbudKutaGiliKutaR16N07S4BySlug, baliIslandCandlelightUbudKutaGiliKutaR16N07S4Product, 'bali-island-candlelight-r16-07-4s', { destination: 'Bali', live: 'bali-island-candlelight-r16-07-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-grand-island-romance-r16-07-5s': makeBookable(baliGrandIslandRomanceUbudKutaGiliKutaR16N07S5BySlug, baliGrandIslandRomanceUbudKutaGiliKutaR16N07S5Product, 'bali-grand-island-romance-r16-07-5s', { destination: 'Bali', live: 'bali-grand-island-romance-r16-07-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-grand-island-escape-r16-08-4s': makeBookable(baliGrandIslandEscapeUbudKutaGiliKutaR16N08S4BySlug, baliGrandIslandEscapeUbudKutaGiliKutaR16N08S4Product, 'bali-grand-island-escape-r16-08-4s', { destination: 'Bali', live: 'bali-grand-island-escape-r16-08-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-grand-island-romance-r16-08-5s': makeBookable(baliGrandIslandRomanceUbudKutaGiliKutaR16N08S5BySlug, baliGrandIslandRomanceUbudKutaGiliKutaR16N08S5Product, 'bali-grand-island-romance-r16-08-5s', { destination: 'Bali', live: 'bali-grand-island-romance-r16-08-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-grand-island-escape-r16-09-4s': makeBookable(baliGrandIslandEscapeUbudKutaGiliKutaR16N09S4BySlug, baliGrandIslandEscapeUbudKutaGiliKutaR16N09S4Product, 'bali-grand-island-escape-r16-09-4s', { destination: 'Bali', live: 'bali-grand-island-escape-r16-09-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-candlelight-honeymoon-r16-09-5s': makeBookable(baliCandlelightHoneymoonUbudKutaGiliKutaR16N09S5BySlug, baliCandlelightHoneymoonUbudKutaGiliKutaR16N09S5Product, 'bali-candlelight-honeymoon-r16-09-5s', { destination: 'Bali', live: 'bali-candlelight-honeymoon-r16-09-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-island-candlelight-r16-10-4s': makeBookable(baliIslandCandlelightUbudKutaGiliKutaR16N10S4BySlug, baliIslandCandlelightUbudKutaGiliKutaR16N10S4Product, 'bali-island-candlelight-r16-10-4s', { destination: 'Bali', live: 'bali-island-candlelight-r16-10-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-grand-island-romance-r16-10-5s': makeBookable(baliGrandIslandRomanceUbudKutaGiliKutaR16N10S5BySlug, baliGrandIslandRomanceUbudKutaGiliKutaR16N10S5Product, 'bali-grand-island-romance-r16-10-5s', { destination: 'Bali', live: 'bali-grand-island-romance-r16-10-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-island-hideaway-r17-07-4s': makeBookable(baliIslandHideawayUbudKutaGiliSeminyakR17N07S4BySlug, baliIslandHideawayUbudKutaGiliSeminyakR17N07S4Product, 'bali-island-hideaway-r17-07-4s', { destination: 'Bali', live: 'bali-island-hideaway-r17-07-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-grand-island-honeymoon-r17-07-5s': makeBookable(baliGrandIslandHoneymoonUbudKutaGiliSeminyakR17N07S5BySlug, baliGrandIslandHoneymoonUbudKutaGiliSeminyakR17N07S5Product, 'bali-grand-island-honeymoon-r17-07-5s', { destination: 'Bali', live: 'bali-grand-island-honeymoon-r17-07-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-island-hideaway-r17-08-4s': makeBookable(baliIslandHideawayUbudKutaGiliSeminyakR17N08S4BySlug, baliIslandHideawayUbudKutaGiliSeminyakR17N08S4Product, 'bali-island-hideaway-r17-08-4s', { destination: 'Bali', live: 'bali-island-hideaway-r17-08-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-candlelight-honeymoon-r17-08-5s': makeBookable(baliCandlelightHoneymoonUbudKutaGiliSeminyakR17N08S5BySlug, baliCandlelightHoneymoonUbudKutaGiliSeminyakR17N08S5Product, 'bali-candlelight-honeymoon-r17-08-5s', { destination: 'Bali', live: 'bali-candlelight-honeymoon-r17-08-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-island-candlelight-r17-09-4s': makeBookable(baliIslandCandlelightUbudKutaGiliSeminyakR17N09S4BySlug, baliIslandCandlelightUbudKutaGiliSeminyakR17N09S4Product, 'bali-island-candlelight-r17-09-4s', { destination: 'Bali', live: 'bali-island-candlelight-r17-09-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-grand-island-honeymoon-r17-09-5s': makeBookable(baliGrandIslandHoneymoonUbudKutaGiliSeminyakR17N09S5BySlug, baliGrandIslandHoneymoonUbudKutaGiliSeminyakR17N09S5Product, 'bali-grand-island-honeymoon-r17-09-5s', { destination: 'Bali', live: 'bali-grand-island-honeymoon-r17-09-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-island-hideaway-r17-10-4s': makeBookable(baliIslandHideawayUbudKutaGiliSeminyakR17N10S4BySlug, baliIslandHideawayUbudKutaGiliSeminyakR17N10S4Product, 'bali-island-hideaway-r17-10-4s', { destination: 'Bali', live: 'bali-island-hideaway-r17-10-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-grand-island-honeymoon-r17-10-5s': makeBookable(baliGrandIslandHoneymoonUbudKutaGiliSeminyakR17N10S5BySlug, baliGrandIslandHoneymoonUbudKutaGiliSeminyakR17N10S5Product, 'bali-grand-island-honeymoon-r17-10-5s', { destination: 'Bali', live: 'bali-grand-island-honeymoon-r17-10-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-kuta-ubud': makeBookable(baliKutaUbudLiveBySlug, baliKutaUbudLiveProduct, 'bali-kuta-ubud', { destination: 'Bali', live: 'bali-kuta-ubud', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-romantic-escape-r01-02-4s': makeBookable(baliRomanticEscapeKutaR01N02S4BySlug, baliRomanticEscapeKutaR01N02S4Product, 'bali-romantic-escape-r01-02-4s', { destination: 'Bali', live: 'bali-romantic-escape-r01-02-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-honeymoon-bliss-r01-02-5s': makeBookable(baliHoneymoonBlissKutaR01N02S5BySlug, baliHoneymoonBlissKutaR01N02S5Product, 'bali-honeymoon-bliss-r01-02-5s', { destination: 'Bali', live: 'bali-honeymoon-bliss-r01-02-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-romantic-escape-r01-03-4s': makeBookable(baliRomanticEscapeKutaR01N03S4BySlug, baliRomanticEscapeKutaR01N03S4Product, 'bali-romantic-escape-r01-03-4s', { destination: 'Bali', live: 'bali-romantic-escape-r01-03-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-candlelight-romance-r01-03-5s': makeBookable(baliCandlelightRomanceKutaR01N03S5BySlug, baliCandlelightRomanceKutaR01N03S5Product, 'bali-candlelight-romance-r01-03-5s', { destination: 'Bali', live: 'bali-candlelight-romance-r01-03-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-coastal-romance-r02-02-4s': makeBookable(baliCoastalRomanceSeminyakR02N02S4BySlug, baliCoastalRomanceSeminyakR02N02S4Product, 'bali-coastal-romance-r02-02-4s', { destination: 'Bali', live: 'bali-coastal-romance-r02-02-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-sunset-romance-r02-02-5s': makeBookable(baliSunsetRomanceSeminyakR02N02S5BySlug, baliSunsetRomanceSeminyakR02N02S5Product, 'bali-sunset-romance-r02-02-5s', { destination: 'Bali', live: 'bali-sunset-romance-r02-02-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-villa-candlelight-r02-03-4s': makeBookable(baliVillaCandlelightSeminyakR02N03S4BySlug, baliVillaCandlelightSeminyakR02N03S4Product, 'bali-villa-candlelight-r02-03-4s', { destination: 'Bali', live: 'bali-villa-candlelight-r02-03-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-sunset-romance-r02-03-5s': makeBookable(baliSunsetRomanceSeminyakR02N03S5BySlug, baliSunsetRomanceSeminyakR02N03S5Product, 'bali-sunset-romance-r02-03-5s', { destination: 'Bali', live: 'bali-sunset-romance-r02-03-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-ubud-retreat-r03-02-4s': makeBookable(baliUbudRetreatUbudR03N02S4BySlug, baliUbudRetreatUbudR03N02S4Product, 'bali-ubud-retreat-r03-02-4s', { destination: 'Bali', live: 'bali-ubud-retreat-r03-02-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-villa-honeymoon-r03-02-5s': makeBookable(baliVillaHoneymoonUbudR03N02S5BySlug, baliVillaHoneymoonUbudR03N02S5Product, 'bali-villa-honeymoon-r03-02-5s', { destination: 'Bali', live: 'bali-villa-honeymoon-r03-02-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-ubud-retreat-r03-03-4s': makeBookable(baliUbudRetreatUbudR03N03S4BySlug, baliUbudRetreatUbudR03N03S4Product, 'bali-ubud-retreat-r03-03-4s', { destination: 'Bali', live: 'bali-ubud-retreat-r03-03-4s', listingPath: '/asia/bali', arrival: 'Bali' }),
  'bali-villa-honeymoon-r03-03-5s': makeBookable(baliVillaHoneymoonUbudR03N03S5BySlug, baliVillaHoneymoonUbudR03N03S5Product, 'bali-villa-honeymoon-r03-03-5s', { destination: 'Bali', live: 'bali-villa-honeymoon-r03-03-5s', listingPath: '/asia/bali', arrival: 'Bali' }),
};
export const bookableBySlug = Object.fromEntries(Object.values(BOOKABLE).map((b) => [b.data.detail.slug, b.data]));
