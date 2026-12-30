<div align="center">

# 🎤 Rijmcontrole

**Het rap-feestspel waarin varkens de microfoon doorgeven.**<br>
Het rijmwoord staat op het scherm, de beat loopt, en jij vult de regel in.

<a href="https://roman-james.github.io/beschonkendienst/rijmcontrole/"><img src="screenshots/knop-speel.png" height="48" alt="Speel nu"></a>
&nbsp;
<a href="#spelvormen"><img src="screenshots/knop-vormen.png" height="48" alt="Bekijk de spelvormen"></a>

<a href="https://roman-james.github.io/beschonkendienst/rijmcontrole/"><img src="screenshots/start.webp" width="900" alt="Startpagina van Rijmcontrole met een giraf en drie varkens met gouden kettingen"></a>

</div>

## Zo speel je

1. **Open het spel** in Chrome, op een laptop met een tv of beamer en een goede speaker.
2. **Kies een spelvorm** en vul de namen in.
3. **Kies een beat en een rijmschema** en klik op "Ondertekenen en beginnen".
4. **Rap elke regel** in vier tellen. Elk blokje is één tel en op het vierde blokje valt het rijmwoord. Het publiek wijst de winnaar aan.

Geen zin om iets in te stellen? Klik op de startpagina op "Begin nu".

<img src="screenshots/instellen.webp" width="800" alt="Scherm waarop je de spelvorm en de spelers kiest">

## Spelvormen

| 1 tegen 1 | Toernooi |
| :---: | :---: |
| <img src="screenshots/1-tegen-1.webp" alt="Twee varkens in een battle, met vier rijmwoorden op het scherm"> | <img src="screenshots/toernooi.webp" alt="Afvalschema met halve finale en finale"> |
| Om de beurt rappen in de boksring, het publiek kiest. Met meer spelers blijft de winnaar staan. | Afvalschema voor 3 tot 16 spelers, in een vol stadion. |
| **Afvalrace** | **Plaatjes** |
| <img src="screenshots/afvalrace.webp" alt="Rijmwoord met een aflopende tijdbalk"> | <img src="screenshots/plaatjes.webp" alt="Acht plaatjes die je op de beat opnoemt"> |
| Elke beurt een nieuw rijmwoord op de snelweg. Te laat of al gezegd kost een leven. | Plaatjes op de beat opnoemen in de discostudio, elk niveau sneller. |

En **Freestyle**: om de beurt rappen op een dak boven de stad, zonder winnaar.

<img src="screenshots/freestyle.webp" width="800" alt="Twee varkens rappen op een dak met een skyline, feestlampjes en een varkensmaan">

## Rijmschema

Blader bij "Kies uw woorden" door de schema's. Het voorbeeld laat meteen zien welke regels op elkaar rijmen: dezelfde kleur is dezelfde klank.

| Schema | Regels |
| --- | --- |
| Paren | AABB |
| Vier op rij | AAAA |
| Om en om | ABAB |
| Omarmd | ABBA |
| Uitglijder | AABA |
| Chaos | ABCD |

Zet "Invullen" op de helft, dan bedenk je de andere rijmwoorden zelf.

<img src="screenshots/woorden.webp" width="800" alt="Voorbeeld van vier regels met gekleurde rijmwoorden en pijlen om een ander schema te kiezen">

## Beats

Zoek op naam, maker of stijl: boom bap, trap, funk, donker of relaxed. Met een hartje bewaar je een beat als favoriet, en de dobbelsteen kiest er een voor je. Na elke partij komt er vanzelf een andere beat.

<img src="screenshots/beats.webp" width="800" alt="Lijst met beats en een speler met hoes, voortgang en knoppen">

| Soort | Aantal | Goed om te weten |
| --- | --- | --- |
| Klaar om te spelen | 80 | Echte beats van 25 producers, meteen op de tel |
| Je eigen mp3's | Zoveel je wilt | Klik op "+ Eigen" of sleep ze in het spel, het tempo en de tel worden vanzelf gemeten. Ze blijven op je computer |
| Via YouTube | 19, plus eigen links | Ook onder "+ Eigen". Met internet, en je tikt de eerste keer vier tellen mee |

> [!TIP]
> Een YouTube-nummer tik je de eerste keer in: druk op spatie op tel 1 en tik door. Doe dit vóór het feest, op de computer waarop je speelt, want daar wordt het onthouden. Wil YouTube een nummer niet afspelen, dan springt er vanzelf een van de 80 beats in. Loopt een eigen mp3 toch naast de tel, schuif hem dan recht met de knoppen "tel" tijdens het spelen.

## Eigen woorden

Vul bij Woorden je eigen rijmwoorden in: één groep per regel, met komma's ertussen. Met de knop "Kopieer link met deze woorden" neem je ze mee naar een andere computer.

## Meer weten

<details>
<summary><b>De winnaar kiezen met de applausmeter</b></summary>

<br>

De applausmeter gebruikt de microfoon en meet voor wie het publiek het hardst schreeuwt. Hij werkt alleen via `https` of `localhost` en neemt niets op.

</details>

<details>
<summary><b>Op je eigen computer draaien</b></summary>

<br>

Download deze map en start daarin een webserver. Zonder webserver kan de browser de beats niet laden.

```
python3 -m http.server
```

Ga daarna naar `http://localhost:8000`.

</details>

<details>
<summary><b>Zelf aanpassen</b></summary>

<br>

Er is niets te bouwen of te installeren.

| Bestand | Inhoud |
| --- | --- |
| `js/woorden.js` | Woorden, boetes en teksten |
| `js/beats.js` | De lijst met beats en bekende nummers |
| `js/poppen.js` | De poppen |
| `js/decor.js` | De achtergrond van elke spelvorm |
| `js/muziek.js` | Afspelen, tempo en microfoon |
| `js/toneel.js` | De spelvormen |
| `js/spel.js` | De pagina's en instellingen |

</details>

## Ook leuk: Beschonkendienst

Zestien korte minigames voor teams, met aan het eind een officiële uitslag over wie het meest beschonken is.

<a href="https://roman-james.github.io/beschonkendienst/"><img src="screenshots/knop-dienst.png" height="48" alt="Speel Beschonkendienst"></a>

---

<sub>Dit is een parodie voor een huisfeest. De Beschonkendienst bestaat niet en heeft niets met de overheid te maken. De poppen zijn geknipt uit een foto van een theatershow; de figuren zijn van de makers daarvan. Gebruik dit dus niet commercieel. De beats zijn van 25 producers en vallen onder verschillende Creative Commons-licenties, zie `beats/LICENTIE.md`. De pictogrammen zijn omgekleurd uit OpenMoji (CC BY-SA 4.0). De lettertypen Fira Sans en PT Serif vallen onder de SIL Open Font License, zie `fonts/`.</sub>
