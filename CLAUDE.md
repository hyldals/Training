# Træningsguide

Telefon-webapp (iPhone, fuldskærm) med animerede øvelser til 6 træningsprogrammer. Brugeren styrer selv tempoet ved at trykke Næste. Sproget i appen er dansk.

## Struktur
- `template.html`: UI, CSS og app-logik. Indeholder pladsholderen `/*CORE*/`.
- `core.js`: animationsmotor og al data (`EX` = øvelser, `PROGRAMS` = programmer og trin).
- `build.js`: `node build.js` samler dem til `index.html` (det er den fil, der udgives).
- `index.html`: byggeresultat. Ret ikke direkte, ret kilderne og byg igen.

## Programmer (id)
db Dumbbell Functional Circuit · pb Runner Power Build · hiit Explosive HIIT Blast · pil Core Stability Pilates · yoga Runner Flexibility Flow · gf Gentle Flow Recovery.

## Animationsmotor (core.js)
- Sidebillede-skelet i SVG. Ben og arme bruger 2-knogle IK. Overkrop fra hoften med vinkel `tor` (0 = op, positiv = fremad, -90 = liggende med hovedet til venstre).
- Hjælper `P(hip,tor,fod1,fod2,hånd1,hånd2,{hd,cv})`. Hænder angives relativt til skulderen.
- Poser pr. øvelse i `poses` med varigheder i `dur`, interpoleret med smoothstep (`lin:true` giver lineær).
- Valg pr. øvelse: `bend` [ben1,ben2,arm] fortegn, `env` (SVG-miljø, klasse `envf`) og `ext` (x-udstrækning), `nodb` (skjul håndvægte), `noground`, `ticks` (rullende gulv), `bar` ('sh' eller 'hip' for stang).
- Planke-hop og sideplanke er tegnet ovenfra (tilnærmelser).
- Trin: `S(key,{section,title,big,unit,note,cues,secs,seq})`. `secs` giver timer. `seq` giver intervaltimer (HIIT) med faser `{key,label,secs,work}`.

## Test
- `node -e "require('./core.js')"` tjekker, at data kan indlæses. Alle øvelser og trin skal have gyldige nøgler i `EX`, og ingen pose må give NaN.
- Visuel kontrol: tegn poserne som kontaktark, eller screenshot med Playwright i 402x874 (iPhone 17 Pro).
- Smoke-test: klik igennem alle trin i alle programmer og tjek for fejl.

## Udgivelse
- GitHub Pages fra `main` og rod. Den udgivne fil skal hedde `index.html`.
- iOS: Del, derefter "Føj til hjemmeskærm". Appen har apple-mobile-web-app-tags og safe-area-padding.
- Fremgang gemmes i localStorage pr. adresse (`wk-<id>`). Skift af adresse nulstiller fremgangen.
- Direkte links: `adresse#id` åbner et program (`#db`, `#pb`, `#hiit`, `#pil`, `#yoga`, `#gf`) og genoptager ved gemt trin. Menukortene er rigtige `<a href="#id">`-links. Sidetitlen skifter til programnavnet, så en genvej på hjemmeskærmen får det navn. Hash-routing er i `template.html` (`nav`, `route`).

## Kendte forbehold
- HIIT: "6 cyklusser" er tolket som arbejde, hvile, arbejde, hvile (2 min pr. cyklus), så det samlede forløb bliver ca. 51 min, ikke de 45 min fra den oprindelige plan.
- Udstyr derhjemme: håndvægte op til 20 kg hver og elastikker. Ingen stang. Styrketrin styres med "stop 1-2 reps før udmattelse" (RIR), tempo og pauser i stedet for %-af-1RM, og appen udregner ikke vægte.
- Runner Power Build (pb) er hjemmeversionen: Front Squats (2 x 20 kg) erstatter Back Squats, og Single-Leg Hip Thrusts (20 kg på hoften) erstatter Hip Thrusts med stang. `backsquat` og `hipthrust` ligger stadig i `EX`, hvis programmet skal bruges i et fitnesscenter igen.
- Skrifter (Manrope, Barlow Condensed) hentes fra Google Fonts. Uden net bruges systemskrifter.

## Idéer
- Indlejre skrifter og tilføje en service worker for fuld offline-brug.
- Gemme valgte vægte pr. øvelse.
