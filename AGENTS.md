# AI-agendi juhised

## Projekti eesmärk

Projekt on tunniplaani rakenduse kasutajaliidese
ümberkujundamine.

Peamine probleem on aktiivse vaate
visuaalse indikaatori puudumine.

Rakendus peab selgelt näitama, milline
vaade on valitud:

- Täna
- Homme
- Nädal
- Kuu

## Tehnoloogiad

Projekt kasutab:

- Node.js
- Vite
- HTML
- CSS
- JavaScript

Ära lisa uusi teeke ega raamistikke
ilma põhjendatud vajaduseta.

## Projekti struktuur

- `index.html` – veebilehe alguspunkt.
- `src/main.js` – tunniplaani andmed ja kuvamine.
- `src/style.css` – veebilehe kujundus.
- `docs/` – disainiprotsessi dokumentatsioon.
- `README.md` – projekti kirjeldus ja käivitamine.

## Kujunduspõhimõtted

Lähtuda tuleb Figma kujundussuunast B.

Olulised elemendid:

- Lilla aktiivne nädalavaate nupp.
- Heledad taustavärvid.
- Värvilised tunnikaardid.
- Selge visuaalne hierarhia.
- Loetavad õppeainete nimetused.
- Erinevatele ekraanisuurustele kohanduv paigutus.

## Andmed

Esimese versiooni aluseks on:

Rühm: RIF 2

Nädal: 46 (9.–15. november 2026)

Tunniplaan sisaldab viit õppetundi,
mis toimuvad neljapäeval ja reedel.

Ära muuda tunniplaani andmeid ilma
algallikaga kontrollimata.

## Arendamise põhimõtted

1. Säilita olemasolev funktsionaalsus.
2. Ära lisa lähteülesandes nõudmata funktsioone.
3. Hoia kood lihtne ja arusaadav.
4. Kasuta tähenduslikke HTML-elemente.
5. Arvesta ligipääsetavusega.
6. Kontrolli kujundust eri ekraanisuurustel.
7. Väldi üleliigseid sõltuvusi.
8. Dokumenteeri olulised muudatused.

## Kontrollimine

Enne muudatuste lõpetamist:

- Käivita `npm run build`.
- Kontrolli veebilehte brauseris.
- Kontrolli tunniplaani andmete õigsust.
- Kontrolli aktiivse vaate eristumist.
- Veendu, et uusi põhjendamata funktsioone ei lisatud.