# Figma ja koodi sünkroonimine

## Kasutatud viis

Ühendasin Figma Code Layeri GitHubi repositooriumiga. GitHubi kood oli Figmas nähtav. GitHubist Figmasse tehtud uuenduse tõin käsitsi: fetchisin haru ja ühendasin selle Figma tööruumi kohalikku harusse.

Figma muudatuste otse GitHubi saatmine ei õnnestunud, sest mul puudus vastav luba Figmas. Mul puudus vajalik administraatoriõigus selle lubamiseks.

Seetõttu jäi ühendus osaliseks. GitHubist Figmasse jõudis muudatus käsitsi, kuid otse Figmast GitHubi muudatust saata ei saanud.

## Commitid

| Commit | Mis toimus | Tulemus |
|---|---|---|
| `8adb70a` | Figma Code Layer avas olemasoleva haru `3-kld-26s-0012-code-layer`. | GitHubi kood oli Figmas nähtav. |
| `e74b5d0` | Figma Make lisas faili `.figma/make/mise.toml`, mis määrab Node.js versiooniks 22. | Push ebaõnnestus. Commit jäi Figma tööruumi ega jõudnud GitHubi. |
| `aed17c6` | GitHubi harus lisati faili `src/style.css` kommentaar `/* Sync check: GitHub → Figma */`. | Muudatus jõudis GitHubi. |
| `1911b68` | GitHubi haru ühendati Figma tööruumi kohaliku haruga. | Kontrollkommentaar ilmus Figma Code Layeri faili `src/style.css`. |

## Tõendid

- Figma Code Layeri seadistus ja haru: kuvatõmmis koodiredaktorist, kus on näha haru `3-kld-26s-0012-code-layer` ja projekti failid.
- Code Layeri asukoht: kuvatõmmis Figma lehelt `06 Main view`.
- GitHubist Figmasse jõudnud muudatus: diff-kuvatõmmis, kus failis on näha kommentaar `/* Sync check: GitHub → Figma */`. Muudatus lisati GitHubi commitiga `aed17c6` ja ühendati Figma kohalikku harusse commitiga `1911b68`.
- Figma pushimise ebaõnnestumine: commit `e74b5d0` jäi Figma kohalikku harusse ega jõudnud GitHubi.

## Ühenduse staatus

GitHubist Figmasse sai muudatuse käsitsi fetchimise ja merge'imisega tuua. Figma ja GitHubi vahel ei olnud automaatset kahepoolset sünkroonimist. Figma otsepushimine jäi organisatsiooni rakenduse õiguste puudumise tõttu tegemata.