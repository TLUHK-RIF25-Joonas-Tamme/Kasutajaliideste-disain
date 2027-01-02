# Kasutajatest

## Eesmärk

Testi eesmärk oli teada saada, kas tunniplaani kasutaja saab aru, milline vaade on valitud, ning leiab kiiresti tänased, homsed ja tulevased tunnid.

## Testijad ja valiku põhjendus

Lähteülesande järgi on lahenduse kasutajad õpilased, kes soovivad tunniplaani kiiresti kontrollida arvutis või telefonis. Valisin testijad, kes kasutavad tunniplaani või muid veebirakendusi ning polnud seda prototüüpi varem näinud.

| Testija | Seos lähteülesande kasutajaga | Seade | Miks valisin |
|---|---|---|---|
| Testija A | Endine üliõpilane | Arvuti | Ta on koolisüsteemist mõnevõrra eemaldunud ja saab anda hinnangu kasutaja vaatenurgast. |
| Testija B | Praegune üliõpilane | Telefon | Ta saab võrrelda lahendust TLÜHK tunniplaani rakendusega. |
| Testija C | Endine üliõpilane | Arvuti | Ta kasutab iga päev erinevaid IT-süsteeme ja saab hinnata nende kasutamist. |

Testijate nimed jätsin dokumentatsioonis anonüümseks.

## Testimise korraldus

- Testimise kuupäev: 25.12.2026
- Kasutasin avaldatud prototüüpi: https://tluhk-rif25-joonas-tamme.github.io/Kasutajaliideste-disain/
- Palusin testijatel ülesanded ise lahendada ja oma mõtteid valjusti kirjeldada.
- Ülesannete ajal ma testijaid ei juhendanud.
- Panin kirja kõhklused, eksimused ja küsimused.

## Testijale antud ülesanded

Ülesanded lugesin testijatele ette täpselt järgmises sõnastuses.

1. „Vaata korraks seda tunniplaani. Milline vaade on sinu arvates praegu valitud? Mille põhjal sa seda arvad?“
2. „Leia, millised tunnid toimuvad neljapäeval, 12. novembril.“
3. „Vaata homse päeva, 13. novembri tunde.“
4. „Vaata järgmise nädala tunniplaani.“
5. „Ava kuuvaade ja liigu eelmisesse kuusse. Mida sa sealt teada saad?“

## Tulemused

### Testija A

| Ülesanne | Mis juhtus? | Kus kõhkles või vajas abi? |
|---|---|---|
| 1 | Testija arvas, et valitud on kuuvaade. | Kõhklusi ega abivajadust ei märkinud. |
| 2 | Leidis tunnid kuuvaate abil kiiresti. | Kõhklusi ega abivajadust ei märkinud. |
| 3 | Kasutas homsete tundide leidmiseks kuuvaadet. | Kõhklusi ega abivajadust ei märkinud. |
| 4 | Ei leidnud järgmise nädala vaadet või tunde, sest neid ei eksisteerinud. | Kõhklusi ega abivajadust ei märkinud. |
| 5 | Eelmisest kuust tunde ei leidnud, sest neid ei eksisteerinud | Kõhklusi ega abivajadust ei märkinud. |



### Testija B

| Ülesanne | Mis juhtus? | Kus kõhkles või vajas abi? |
|---|---|---|
| 1 | Testija sai enda sõnul kohe aru, et valitud on kuuvaade. | Kõhklusi ega abivajadust ei märkinud. |
| 2 | Leidis tunnid kuuvaates kiiresti. | Kõhklusi ega abivajadust ei märkinud. |
| 3 | Kasutas homsete tundide leidmiseks kuuvaadet ja leidis need kohe. | Kõhklusi ega abivajadust ei märkinud. |
| 4 | Ei leidnud järgmise nädala vaadet või tunde, sest neid ei eksisteerinud. | Kõhklusi ega abivajadust ei märkinud. |
| 5 | Eelmisest kuust tunde ei leidnud, sest neid ei eksisteerinud | Kõhklusi ega abivajadust ei märkinud. |



### Testija C

| Ülesanne | Mis juhtus? | Kus kõhkles või vajas abi? |
|---|---|---|
| 1 | Testija sai kohe aru, et valitud on nädalavaade. | Kõhklusi ega abivajadust ei märkinud. |
| 2 | Leidis neljapäevased tunnid umbes kümne sekundiga. | Kõhklusi ega abivajadust ei märkinud. |
| 3 | Leidis homsed tunnid kohe. | Kõhklusi ega abivajadust ei märkinud. |
| 4 | Ei leidnud järgmise nädala vaadet või tunde, sest neid ei eksisteerinud. | Kõhklusi ega abivajadust ei märkinud. |
| 5 | Eelmisest kuust tunde ei leidnud, sest neid ei eksisteerinud | Kõhklusi ega abivajadust ei märkinud. |

Testija kommentaar: „Kalendrivaade puudub.“

## Järeldused ja parandused

Testijad leidsid tänased ja homsed tunnid enda sõnul kiiresti ning ei märganud ülesannete ajal kõhklusi ega vajanud abi.

Ükski testija ei leidnud järgmise nädala vaadet või tunde. Eelmisest kuust tunde ei leitud, kuna rohkem lähteandmeid ei sisestatud. Testija C tõi eraldi välja, et kalendrivaade puudub. 

Testimise põhjal selgus, et olemasolev tunniplaani näidisandmestik on väike. Selles on tunnid ainult 12. ja 13. novembril, mistõttu teistel nädalatel ja kuudel tunde ei kuvata.

Lähteandmeid juurde ei lisatud, kuna see vajaks uut testimist uute testitavatega.


## Kas lahendus vastab algprobleemile?

Testijad oskasid nimetada, milline vaade oli valitud. 