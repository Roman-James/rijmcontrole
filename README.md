# Rijmcontrole

Een rap-feestspel van de Beschonkendienst, voor oud en nieuw. Het rijmwoord staat op het scherm, de beat loopt, en jij vult de regel in.

## Spelen

Open `index.html` in Chrome, op een laptop met een tv, beamer en goede speaker. Zet er een webserver onder als je nummers van YouTube wilt gebruiken, bijvoorbeeld GitHub Pages of:

```
python3 -m http.server
```

en ga dan naar `http://localhost:8000`.

| Spelvorm | Wat je doet |
| --- | --- |
| 1 tegen 1 | Om de beurt rappen, het publiek wijst de winnaar aan. Met meer spelers blijft de winnaar staan. |
| Toernooi | Afvalschema voor 3 tot 16 spelers. |
| Freestyle | Om de beurt, zonder winnaar. |
| Afvalrace | Elke beurt een nieuw rijmwoord. Te laat of al gezegd kost een leven. |
| Plaatjes | Plaatjes op de beat opnoemen, elk niveau sneller. |

De winnaar kies je zelf, of met de geluidsmeter. Die gebruikt de microfoon, werkt alleen via `https` of `localhost`, en neemt niets op.

## Beats

- **Eigen beats:** 12 stuks, zelf gemaakt. Werken zonder internet.
- **Bekende instrumentals:** 19 stuks, via de speler van YouTube. Er zit geen muziek van anderen in deze map.
- **Zelf toevoegen:** plak een YouTube-link of kies een mp3 van je eigen computer. De mp3 blijft in je browser.

Een YouTube-nummer tik je de eerste keer in: druk op spatie op tel 1 en tik door. Dat wordt onthouden. Doe dit voor het feest, op de computer waarop je speelt. Wil YouTube een nummer niet afspelen, dan springt er vanzelf een eigen beat in.

## Eigen woorden

Op de pagina kan het bij Woorden: één groep rijmwoorden per regel, met komma's ertussen. Met de knop "Kopieer link met deze woorden" neem je ze mee naar een andere computer.

De vaste woorden staan in `js/woorden.js`, in dezelfde vorm.

## Bestanden

| Bestand | Inhoud |
| --- | --- |
| `js/woorden.js` | Woorden, boetes en teksten |
| `js/beats.js` | De eigen beats en de lijst met bekende nummers |
| `js/poppen.js` | De poppen en het decor |
| `js/muziek.js` | Afspelen, tempo en microfoon |
| `js/toneel.js` | De spelvormen |
| `js/spel.js` | De pagina's en instellingen |

Er is niets te bouwen of te installeren.

## Goed om te weten

Dit is een parodie voor een huisfeest. De Beschonkendienst bestaat niet en heeft niets met de overheid te maken. De poppen zijn geknipt uit een foto van een theatershow; de figuren zijn van de makers daarvan. Gebruik dit dus niet commercieel.

De lettertypen Fira Sans en PT Serif vallen onder de SIL Open Font License, zie `fonts/`.
