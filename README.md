<div align="center">

# 🎤 Rijmcontrole

**Het rap-feestspel waarin varkens de microfoon doorgeven.**<br>
Het rijmwoord staat op het scherm, de beat loopt, en jij vult de regel in.

<a href="https://roman-james.github.io/beschonkendienst/rijmcontrole/"><img src="screenshots/knop-speel.png" height="48" alt="Speel nu"></a>
&nbsp;
<a href="#spelvormen"><img src="screenshots/knop-vormen.png" height="48" alt="Bekijk de spelvormen"></a>

<a href="https://roman-james.github.io/beschonkendienst/rijmcontrole/"><img src="screenshots/start.webp" width="900" alt="Hoofdmenu van Rijmcontrole met een graffitilogo, een oranje menu en vier poppen"></a>

</div>

## Zo speel je

1. **Open het spel** in Chrome, op een laptop met een tv of beamer en een goede speaker.
2. **Klik op Play** en kies bovenaan een spelvorm.
3. **Vul de namen in** en kies een beat en een rijmschema. Alles staat op één scherm.
4. **Druk op Start** en rap elke regel in vier tellen. Elk blokje is één tel en op het vierde blokje valt het rijmwoord. Het publiek wijst de winnaar aan.

Het spel zelf is in het Engels. De rijmwoorden kies je bij "Rhymes": Nederlands of Engels.

<img src="screenshots/instellen.webp" width="800" alt="Scherm met spelers, beats, rijmschema en een grote startknop">

## Spelvormen

| 1v1 | Tournament |
| :---: | :---: |
| <img src="screenshots/1-tegen-1.webp" alt="Twee varkens in een boksring, met vier rijmwoorden op het scherm"> | <img src="screenshots/toernooi.webp" alt="Halve finale met twee poppen tegenover elkaar op een LAN-party"> |
| Om de beurt rappen in de boksring, het publiek kiest. Met meer spelers blijft de winnaar staan. | Afvalschema voor 3 tot 16 spelers, op een LAN-party. |
| **Knockout** | **Pictures** |
| <img src="screenshots/afvalrace.webp" alt="Rijmwoord met een aflopende tijdbalk"> | <img src="screenshots/plaatjes.webp" alt="Acht pixelplaatjes die je op de beat opnoemt"> |
| Elke beurt een nieuw rijmwoord, 's nachts op de weg. Te laat of al gezegd kost een leven. | Plaatjes op de beat opnoemen op de dansmat, elk level sneller. |

En **Freestyle**: om de beurt rappen bij het skatepark, zonder winnaar.

<img src="screenshots/freestyle.webp" width="800" alt="Twee varkens rappen voor oude skatebeelden">

## Rijmschema

Blader rechts bij "Rhymes" door de schema's. Het voorbeeld laat meteen zien welke regels op elkaar rijmen: dezelfde kleur is dezelfde klank.

| Schema | Regels |
| --- | --- |
| Couplets | AABB |
| Four in a row | AAAA |
| Alternate | ABAB |
| Enclosed | ABBA |
| Slip-up | AABA |
| Chaos | ABCD |

Zet "Fill in" op "Every other word is yours", dan bedenk je de andere rijmwoorden zelf.

## Beats

Zoek op naam, maker of stijl: boom bap, trap, funk, dark of relaxed. Met een hartje bewaar je een beat als favoriet, en de dobbelsteen kiest er een voor je. Na elke partij komt er vanzelf een andere beat.

| Soort | Aantal | Goed om te weten |
| --- | --- | --- |
| Klaar om te spelen | 80 | Echte beats van 25 producers, meteen op de tel |
| Je eigen mp3's | Zoveel je wilt | Klik op "+ Own" of sleep ze in het spel, het tempo en de tel worden vanzelf gemeten. Ze blijven op je computer |
| Via YouTube | 19, plus eigen links | Ook onder "+ Own". Met internet, en je tikt de eerste keer vier tellen mee |

> [!TIP]
> Een YouTube-nummer tik je de eerste keer in: druk op spatie op tel 1 en tik door. Doe dit vóór het feest, op de computer waarop je speelt, want daar wordt het onthouden. Wil YouTube een nummer niet afspelen, dan springt er vanzelf een van de 80 beats in. Loopt een eigen mp3 toch naast de tel, schuif hem dan recht met de knoppen "beat" tijdens het spelen.

## Eigen woorden

Klik op "Pick words" en vul je eigen rijmwoorden in: één groep per regel, met komma's ertussen. Met de knop "Copy link with these words" neem je ze mee naar een andere computer.

Zit je vast? Open bij Options de Rhyme console (of druk op ~), typ een woord en je krijgt er rijm op.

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
| `js/woorden.js` | Nederlandse woorden, straffen en teksten |
| `js/words-en.js` | Engelse woorden en plaatjes |
| `js/beats.js` | De lijst met beats en bekende nummers |
| `js/poppen.js` | De poppen |
| `js/decor.js` | De achtergrond van elke spelvorm, met video uit `beeld/` |
| `js/muziek.js` | Afspelen, tempo en microfoon |
| `js/toneel.js` | De spelvormen |
| `js/spel.js` | Menu, lobby en instellingen |

</details>

---

<sub>Gemaakt voor een huisfeest. De poppen zijn geknipt uit een foto van een theatershow; de figuren zijn van de makers daarvan. Gebruik dit dus niet commercieel. De beats en hoezen zijn van 25 producers en vallen onder verschillende Creative Commons-licenties, zie `beats/LICENTIE.md`. De videobeelden staan in `beeld/LICENTIE.md`. De pixelplaatjes zijn gemaakt van OpenMoji (CC BY-SA 4.0). Fira Sans valt onder de SIL Open Font License. De gewone letter is Tahoma van het [Wine-project](https://gitlab.winehq.org/wine/wine/-/tree/master/fonts), LGPL 2.1, ingekort en omgezet naar woff2. De vette letter is DejaVu Sans Condensed. Zie `fonts/`. De graffitiwoorden in `img/graf/` zijn plaatjes, gemaakt met Beatstreet van Danny Bernecker; het lettertype zelf zit er niet bij.</sub>
