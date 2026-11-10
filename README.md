Figma vaatamise link -> https://www.figma.com/design/YQEV4mKKma9tICLwHaUcvy/Tunniplaan---Joonas-Tamme?m=auto&t=IA7Fx6RFjJM3H38h-1




# Kasutajaliideste disain – tunniplaani rakendus

## Projekti kirjeldus

Projekti eesmärk on parandada olemasoleva tunniplaani
rakenduse kasutajaliidest.

Peamine probleem on see, et nuppude „Täna“, „Homme“,
„Nädal“ ja „Kuu“ kasutamisel ei ole selgelt näha,
milline vaade on parasjagu aktiivne.

Uue kasutajaliidese eesmärk on muuta aktiivne vaade
visuaalselt eristatavaks ning tunniplaani info
selgemaks ja lihtsamini loetavaks.

Projekt on loodud õppeaine „Kasutajaliideste disain“
raames.

## Kasutaja ja põhikasutusjuhtum

Rakendus on mõeldud üliõpilastele, kes soovivad
kiiresti vaadata oma tunniplaani.

Põhikasutusjuhtum:

Kasutaja avab tunniplaani, et kontrollida oma
õppetunde ja mõista kohe, milline ajavaade
on parasjagu aktiivne.

## Kujundus

Projekti käigus koostasin kaks kujundussuunda.

### Suund A

ChatGPT abil loodud kujundus, mille sisendiks olid
ainult lähteülesanne ja tunniplaani sisu.

Tulemuseks oli tumepunaste elementidega
tabelipõhine tunniplaan.

Dokumentatsioon: [Suund A](docs/directions/a.md)

### Suund B

ChatGPT abil loodud kujundus, mille sisendiks olid
lähteülesanne, tunniplaani sisu ja moodboard.

Tulemuseks oli lilla põhivärvi ja värviliste
tunnikaartidega tunniplaan.

Dokumentatsioon: [Suund B](docs/directions/b.md)

### Valitud kujundussuund

Edasiseks arendamiseks valisin kujundussuuna B.

Valiku põhjuseks oli selgelt eristatud aktiivne
nädalavaade, korrastatud paigutus ja värvilised
tunnikaardid.


## Kasutatud tehnoloogiad

| Tehnoloogia | Kasutus ja põhjendus |
|---|---|
| Node.js | Võimaldab kasutada JavaScripti arendustööriistu. |
| Vite | Kiire ja lihtne veebirakenduse arenduskeskkond. |
| HTML | Veebilehe struktuuri loomine. |
| CSS | Kujunduse ja eri ekraanisuurustele kohanduva paigutuse loomine. |
| JavaScript | Tunniplaani andmete hoidmine ja kuvamine. |

Valisin Vite koos tavalise JavaScriptiga, sest
rakenduse esimene versioon on väike ega vaja
keerukamat raamistikku.

## Projekti käivitamine

### Eeldused

Arvutisse peab olema paigaldatud Node.js ja npm.

### 1. Klooni projekt


Liigu kloonitud projekti kausta.

### 2. Paigalda sõltuvused

```bash
npm install
```

### 3. Käivita arendusserver

```bash
npm run dev
```

Ava brauseris terminalis kuvatud aadress,
näiteks:

http://localhost:5173/

### 4. Koosta tootmisversioon

```bash
npm run build
```

Valmis failid luuakse kausta `dist/`.

## Rakenduse praegune seis

Rakenduses on teostatud RIF 2 rühma
46. nädala tunniplaani põhivaade.

Kuvatakse:
- Nupud „Täna“, „Homme“, „Nädal“ ja „Kuu“.
- Aktiivne „Nädal“ vaade.
- Nädala kuupäevad.
- Neljapäeva ja reede õppetunnid.
- Õppeainete nimetused.
- Õppejõud.
- Tundide kellaajad ja mahud.
- Erinevate värvidega tunnikaardid.

Rakenduse kujundus kohandub erinevatele
ekraanisuurustele.

### Piirangud

Praegu on teostatud ainult üks nädalavaade.

Vaatevaliku nupud ja nädalate vahel liikumise
nupud ei ole veel funktsionaalsed.

Tunniplaani andmed asuvad JavaScripti failis
ja neid ei laadita välisest andmeallikast.

Ligipääsetavuse nõuete täielikule vastavusele
ei ole veel kontrolli tehtud.

## Tehisintellekti kasutamine

Kasutasin projekti käigus ChatGPT-d:

- Lähteülesande sõnastamise abistamiseks.
- Kujundussuundade A ja B genereerimiseks.
- Kujundussuundade võrdlemiseks.
- Veebirakenduse esialgse koodi koostamiseks.
- Dokumentatsiooni koostamise abistamiseks.

AI loodud tulemusi võrdlesin lähteülesande
ja olemasoleva tunniplaani sisuga.


## Dokumentatsioon

Projekti dokumentatsioon asub kaustas `docs/`.

Kujundussuundade kirjeldused:

- [Kujundussuund A](docs/directions/a.md)
- [Kujundussuund B](docs/directions/b.md)
- [Kujundussuund C](docs/directions/c.md)

Disainiprotsessi märkmed:

- [Design notes](docs/design-notes.md)

## Edasised arendusvõimalused

- Vaatevaliku nuppude funktsionaalsuse lisamine.
- Teiste nädalate kuvamine.
- Mobiilivaate täiendav kontrollimine.
- Ligipääsetavuse kontrollimine.
- Kasutajatega testimine.