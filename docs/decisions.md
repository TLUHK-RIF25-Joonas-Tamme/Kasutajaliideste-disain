# Disainiotsused

Selles failis dokumenteerin tunniplaani rakenduse arendamise käigus tehtud olulisemad disainiotsused ja nende põhjendused.

---

## Otsus 1 – Kujundussuuna B valimine

**Kuupäev:** 11.11.2026  
**Staatus:** Valitud ja esialgselt teostatud  
**Teema:** Tunniplaani kasutajaliidese kujundussuuna valik

### Kontekst

Seminaris lõin ChatGPT abil kaks kujundussuunda.

- **Suund A:** AI loodud kujundus, mille aluseks olid ainult lähteülesanne ja tunniplaani sisu.
- **Suund B:** AI loodud kujundus, mille loomisel kasutasin lisaks lähteülesandele ka enda koostatud moodboard'i.

Mõlemad kujundused lahendasid aktiivse vaate eristamise probleemi, kuid erinesid paigutuse ja visuaalse stiili poolest.

### Otsus ja põhjendus

Valisin edasiseks arendamiseks kujundussuuna B, sest see on minu arvates selgem ja visuaalselt huvitavam. Minu projekti peamine eesmärk on võimaldada kasutajal kiiresti tunniplaani vaadata ja aru saada, milline ajavaade on parasjagu aktiivne. Suunas B eristub aktiivne „Nädal“ nupp teistest lilla taustavärviga ning õppeained on paigutatud eraldi värvilistele kaartidele. Selline paigutus sobib kolledži konteksti, sest tunniplaani päevad, kellaajad ja õppeained on selgelt eraldatud. Minu enda disainiotsus oli valida edasiseks arendamiseks just see kujundus ning kasutada moodboard'ist inspireeritud värvilisi tunnikaarte, mitte jääda AI esimese pakutud lahenduse juurde. Suunast A võtan üle võimalikult lihtsa ja loetava informatsiooni esitamise põhimõtte, kuid jätan välja filtrid, mille vajalikkus ei ole kinnitatud. Kuigi AI pakkus suunas B õppeainetele erinevaid värve ja ikoone, tuleb nende kasulikkust veel kontrollida. Enne edasist arendamist tuleb kontrollida ka värvide kontrastsust, aktiivse nupu eristatavust ja kujunduse toimimist väiksematel ekraanidel.

### Minu enda disainiotsused

- Valisin edasiseks arendamiseks kujundussuuna B.
- Otsustasin säilitada selgelt eristatud aktiivse nädalavaate.
- Võtsin moodboard'ist üle värviliste tunnikaartide ja ümardatud nuppude põhimõtted.
- Otsustasin keskenduda esialgu ühe nädalavaate teostamisele.

### Mida võtan teisest suunast üle?

**Suunast A:**
- Lihtsa ja selge informatsiooni esitamise.
- Olulise info esiletõstmise.
- Üleliigsete elementide vältimise.

### Mis jäi lahtiseks?

- Kas värvilised tunnikaardid aitavad kasutajal infot kiiremini leida?
- Kas aktiivne nupp eristub piisavalt ka ilma värvita?
- Kas kõik tekstid ja nupud vastavad WCAG 2.2 AA nõuetele?
- Kuidas toimib kujundus mobiilivaates?

### Seotud dokumendid

- [Kujundussuund A](directions/a.md)
- [Kujundussuund B](directions/b.md)
- [Disainimärkmed](design-notes.md)



---

## Otsus 2 – Disainisüsteemi loomine AI abil

**Kuupäev:** 01.12.2026  
**Staatus:** Teostatud  
**Teema:** Figma disainisüsteemi ja veebirakenduse CSS-tokenite loomine

### Kontekst

Kodutöö 3 eesmärk oli muuta eelnevalt valitud tunniplaani kujundussuund B disainisüsteemiks, kus värvid, tekstisuurused ja vahed on muutujad, korduvad elemendid komponendid ning desktopi- ja mobiilivaade kasutavad Auto Layouti.

Otsustasin kasutada selle töö tegemisel ChatGPT Figma pluginat, sest AI kasutamine oli kodutöös lubatud ja tahtsin proovida, kui palju disainisüsteemi loomisest on võimalik automatiseerida.

### Millise töö tegi AI?

Kasutasin ChatGPT-d koos Figma pluginaga järgmiste tegevuste tegemiseks.

| Etapp | AI tehtud töö | Tööriist |
|---|---|---|
| Värvimuutujad | Lõi värviprimitiivid, semantilised tokenid ja Light-moodi. | ChatGPT + Figma plugin |
| Tüpograafia | Lõi tekstisuuruste muutujad, Desktop/Mobile-moodid ja tekstistiilid. | ChatGPT + Figma plugin |
| Spacing ja radius | Lõi vahede ja nurkade ümardamise muutujad. | ChatGPT + Figma plugin |
| Komponendid | Lõi `ViewButton`, `LessonCard`, `DateCard` ja `NavigationButton` komponendid koos variantidega. | ChatGPT + Figma plugin |
| Auto Layout | Ehitas komponentide põhjal desktopi- ja mobiilivaate. | ChatGPT + Figma plugin |
| CSS-tokenid | Koostas Figma muutujatele vastava `tokens.css` faili ja aitas siduda need veebirakenduse kujundusega. | ChatGPT |

### Millised olid minu disainiotsused?

Minu varasem otsus oli valida edasiseks arendamiseks kujundussuund B, sest selle värvilised tunnikaardid ja selgelt eristatud aktiivne „Nädal“ nupp toetasid minu lähteülesannet.

Kolmanda kodutöö puhul otsustasin säilitada sama visuaalse suuna, mitte luua uut kujundust.

Soovisin, et aktiivne nädalavaade oleks jätkuvalt selgelt nähtav ning tunniplaani päevad, kellaajad ja õppeained oleksid üksteisest eristatavad.

Samuti otsustasin kasutada AI abi disainisüsteemi tehnilisel loomisel, kuid kontrollida tulemust nii Figmas kui ka brauseris.

Täpsed muutujate väärtused, tekstiskaala ja osa komponentide tehnilistest lahendustest pakkus välja AI. Need ei olnud kõik minu algsed valikud ning nende sobivust tuleb hinnata valitud kujundussuuna ja lähteülesande põhjal.

### Mida AI tulemuses parandati?

| Probleem | Parandus | Põhjus |
|---|---|---|
| Esialgses mobiilivaates murdusid pikad õppeainete nimetused ebasobivalt. | AI abil loodi eraldi `LessonCardMobile` komponent, kus õppeaine nimetus kasutab kaardi laiust paremini ära. | Tekst pidi olema loetav ka 320 px laiusel ekraanil. |
| Desktopi tunnikaardi horisontaalne paigutus ei sobinud väikesele ekraanile. | Mobiilivaates paigutati ikoon ja tunni maht ülemisele reale ning õppeaine info nende alla. | Väiksemal ekraanil oli vaja teistsugust paigutust. |
| CSS-tokenite lisamise järel ei rakendunud osa veebirakenduse kujundusest korrektselt. | Kontrollisin CSS-failide sisu ja parandasin probleemi, mille järel kujundus hakkas uuesti tööle. | Figma ja veebirakenduse välimus pidid olema omavahel kooskõlas. |
| Figma ja veebirakenduse paigutust oli vaja võrrelda. | Kontrollisin valmis desktopi- ja mobiilivaadet brauseris. | AI loodud lahendus vajas visuaalset kontrolli. |

### Tulemus

Töö tulemusena on Figmas olemas värvi-, tüpograafia- ja spacing-muutujad, tekstistiilid ning korduvkasutatavad komponendid.

Tunniplaani põhivaade on loodud Auto Layoutiga nii desktopi- kui ka mobiilivaates.

Veebirakenduses kasutatakse Figma tokenitele vastavaid CSS-muutujaid ning kontrollisin mõlema ekraanisuuruse kujundust brauseris.

Selle töö käigus sain aru, et AI võib disainisüsteemi loomist oluliselt kiirendada, kuid ei asenda disaineri otsuseid ega tulemuse kontrollimist.

### Edasised kontrollid

Enne lõplikku esitamist tuleb kontrollida ka värvikontrastsust ja seda, kas aktiivne vaade on piisavalt eristatav ilma ainult värvile toetumata. Samuti tuleb veenduda, et kõik Figma muutujad ja CSS-tokenite nimed vastavad üksteisele.

### Seotud dokumendid

- [Disainimärkmed](design-notes.md)
- [Kujundussuund B](directions/b.md)
- Figma fail „Tunniplaan – Joonas Tamme“, lehed `05 UI-kit` ja `06 Main view`.
- Veebirakenduse failid `src/styles/tokens.css` ja `src/style.css`.



---

## Otsus 3 – Figma ja GitHubi sünkroonimise viis

**Kuupäev:** 02.01.2027  
**Staatus:** Osaliselt teostatud  
**Teema:** Figma Code Layeri ühendamine GitHubi haruga

### Kontekst

Ülesande käigus oli vaja kontrollida, kas muudatused liiguvad GitHubi ja Figma vahel mõlemas suunas. Figma Code Layer avas GitHubi haru `3-kld-26s-0012-code-layer`, kuid Figma poolelt tehtud muudatuse otse GitHubi saatmine ei õnnestunud. Organisatsiooni Figma GitHubi rakendus polnud lubatud ja mul puudus selle lubamiseks vajalik administraatoriõigus.

### Otsus ja põhjendus

Otsustasin kontrollida GitHubist Figmasse jõudmist käsitsi fetchimise ja merge'imisega. See võimaldas näha, kas GitHubi harus tehtud muudatus jõuab Figma Code Layeri failidesse ka siis, kui automaatne kahepoolne ühendus ei tööta.

GitHubi harus lisasin faili `src/style.css` kontrollkommentaari. Figma tõi uuenduse sisse ning pärast merge'i oli kommentaar Figma Code Layeris nähtav. GitHubi jätsin koodi allikaks. Figma kohalik haru jäi GitHubi harust nelja commit'i võrra ette ja sellest harust midagi GitHubi ei pushitud.

### Tulemus

GitHubist Figmasse jõudis muudatus käsitsi. Figma otsepushimine jäi õiguste puudumise tõttu tegemata, seega automaatne kahepoolne sünkroonimine ei tööta.

| Commit | Kontekst |
|---|---|
| `aed17c6` | GitHubi harus lisati faili `src/style.css` kommentaar `/* Sync check: GitHub → Figma */`. |
| `1911b68` | GitHubi muudatus ühendati Figma tööruumi kohalikku harusse ning kommentaar muutus Figma Code Layeris nähtavaks. |
| `e74b5d0` | Figma Make lisas `.figma/make/mise.toml` faili. Push ebaõnnestus ja commit jäi Figma tööruumi. |

### AI kasutamine

Kasutasin Figma Code Layeri AI-koodiagenti haru seisundi kontrollimiseks, GitHubi uuenduse fetchimiseks ja kohaliku haruga ühendamiseks. Kontrollisin tulemust commit'i info ja koodifaili diff'i põhjal. AI ei saanud muudatust GitHubi pushida, sest organisatsiooni Figma GitHubi rakendus polnud lubatud.

### Seotud dokumendid ja tõendid

- [Figma ja koodi sünkroonimine](figma-code-sync.md)
- [Disainimärkmed](design-notes.md)
- GitHubi commit `aed17c6` ja Figma kohaliku merge'i commit `1911b68`.
- Kuvatõmmised Figma Code Layerist ja GitHubi commit'ist.
## Kasutajatesti valik ja meetod

Valisin kolm testijat, sest nad sobivad lähteülesande kasutajate hulka ning kasutavad tunniplaani või teisi veebirakendusi. Testijate seas oli praegune ja endisi üliõpilasi. Testimisel kasutas üks inimene telefoni ja kaks arvutit, nii sain vaadata lahendust mõlemal seadmetüübil.

Kasutasin etteantud ülesannetega kasutajatesti ja palusin testijatel oma mõtteid valjusti kirjeldada. Valisin selle meetodi, et näha, kas nad märkavad aktiivset vaadet ja leiavad tunnid ilma minu juhendamiseta. Ülesanded lugesin kõigile ette samas sõnastuses.

## AI kasutamine

Kasutasin ChatGPT-d vaadete vahetamise ja tunniplaani navigeerimise koodi koostamisel ning testikava sõnastamisel. Käivitasin rakenduse arenduskeskkonnas, kontrollisin ehitust ja avaldasin lehe. Kasutajatestid tegin ise ning dokumenteerisin testijate vastused.
