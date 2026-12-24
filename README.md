# Greve-IM

Norsk læringsnettsted for elever på informasjonsteknologi og medieproduksjon. Dekker **Konseptutvikling og programmering**, **Teknologiforståelse** og **Produksjon og historiefortelling** (Vg1), og **Driftsstøtte**, **Brukerstøtte** og **Utvikling** (Vg2).

Nettstedet er vanlige HTML-filer. Det trenger ingen installasjon og ikke noe byggesteg.

## Legg det ut på GitHub Pages

1. Last opp alt innholdet i denne mappa til repositoryet, slik at `index.html` ligger øverst. GitHub tar høyst 100 filer om gangen i nettleseren.
2. Gå til **Settings → Pages**, velg grenen `main` og mappa `/ (root)`, og trykk **Save**.
3. Etter et par minutter ligger siden på `https://BRUKERNAVN.github.io/REPONAVN/`.

## Se siden på egen maskin

Dobbeltklikk på `index.html`. Alt unntatt Python virker da. For å få med Python starter du en lokal server i mappa:

    python -m http.server

Åpne så http://localhost:8000. Live Server i VS Code går også.

## Koden er forklart

All kode har forklaringer på norsk, både eksemplene elevene ser, og filene som driver nettstedet. Forklaringen står alltid på linja **over** det den gjelder:

| Språk | Slik skrives en kommentar |
| --- | --- |
| HTML | `<!-- forklaring -->` |
| CSS | `/* forklaring */` |
| JavaScript | `// forklaring` eller `/* forklaring */` |
| Python, PowerShell | `# forklaring` |
| SQL | `-- forklaring` |

Vil du forstå hvordan nettstedet virker, kan du lese filene i denne rekkefølgen: `assets/innhold.js` (menyen), `assets/nettsted.js` (toppen, menyen og øvelsene), `assets/editor.js` (kodefeltene) og `assets/stil.css` (utseendet).

Kommentarer teller ikke med når en øvelse blir sjekket.

## Endre innhold

| Hva | Hvor |
| --- | --- |
| Tekst og øvelser på en side | HTML-fila, for eksempel `css/flexbox.html` |
| Menyen, rekkefølgen, søkeord og navnet på nettstedet | `assets/innhold.js` |
| Forsiden | `index.html` |
| Farger og utseende | `assets/stil.css` (fargene står øverst) |
| Filer til nedlasting | `filer/` |
| Øvingsdatabasen for SQL | `assets/database.js` |

### Ny side

1. Kopier `mal.html` til riktig mappe og gi den et nytt navn.
2. Endre `data-side="html/filnavn"` til riktig mappe og filnavn (uten `.html`).
3. Legg til en linje i `assets/innhold.js`. Da kommer siden i menyen, søket og «forrige/neste». Skriv `del: "Overskrift"` på en side for å starte en ny gruppe i menyen.

### Nytt tema, for eksempel Yrkesfaglig fordypning

1. Lag en mappe, for eksempel `yff`, og legg sidene der.
2. Legg til en ny blokk i `temaer` i `assets/innhold.js`: `{ id: "yff", fag: "yff", navn: "Yrkesfaglig fordypning", om: "...", sider: [ ... ] }`.
3. Legg til faget i lista `fag` øverst i samme fil, så kommer det i toppmenyen. Kopier `drift/index.html` til den nye mappa som oversiktsside, og endre `data-side`, tittel og ingress.
4. Gi temaet en farge øverst i `assets/stil.css`: `[data-tema="yff"] { --t: ...; --tt: ...; --ts: ...; }`.
5. Temaet får et enkelt skjold automatisk. Et eget skjold tegnes i `felt` i `assets/nettsted.js`.

## Øvelser

**Spørsmål** er en `<div class="sporsmal">` med en punktliste. Riktig svar har `data-rett`. Svarene stokkes automatisk.

**Koble sammen** er en `<dl class="koble">` med begreper i `<dt>` og forklaringer i `<dd>`. Forklaringene stokkes automatisk.

**Sjekklister** er en `<ul class="avkryss">`. Hvert punkt blir en avkryssingsboks som huskes i nettleseren.

**Øvingsterminal** er en `<div class="terminal">`. Hver kommando står på en linje som begynner med `> `, og svaret står under.

**Samtaleøvelser** er en `<div class="samtale" data-hvem="Navn">`. Hver scene starter med `# navn`. Svar skrives `+> Godt svar => nesteScene | Forklaring` eller `-> Svakt svar => nesteScene | Forklaring`. En scene uten svar er en slutt, og `ferdig` etter navnet betyr at øvelsen er løst.

**Kodeoppgaver** er en `<div class="oppgave" data-sprak="...">` med disse delene:

| Del | Innhold |
| --- | --- |
| `class="start"` | Koden eleven begynner med |
| `class="html"` | HTML som hører til (for css og js) |
| `class="inndata"` | Svar til `input()` (Python) |
| `class="fasit"` | Løsningsforslaget |
| `class="sjekk"` | Én test per linje: `Forklaring :: test` |
| `class="etter"` | SQL som sjekker tabellen etterpå (for INSERT, UPDATE og CREATE) |
| `class="hint"` | Et hint |

Testen er et uttrykk som skal være sant:

- **html, css, js:** `$("h1")` finner ett element, `$$("li")` finner alle, `stil("h1", "color")` gir utregnet CSS, `LOGG` er det som er skrevet med `console.log`, og `KODE` er elevens kode.
- **python:** `UT` er utskriften, `KODE` er koden, og `KJOR("svar")` kjører programmet på nytt med andre svar til `input()`. Elevens egne funksjoner kan kalles direkte.
- **sql:** trenger ingen tester. Resultatet sammenlignes med løsningsforslaget.

Skal du skrive `</script>` inne i en kodeblokk, må det stå `<\/script>`.

Øvelsene er til egentrening. Løsningsforslag og tester ligger åpent i kildekoden, så de egner seg ikke til vurdering.

## Personvern

Koden kjører i nettleseren til eleven. Siden har ingen innlogging, ingen informasjonskapsler og ingen sporing, og den henter ikke skrifter eller skript fra andre nettsteder. Fremdrift og kode lagres bare lokalt i nettleseren (`localStorage`). GitHub, som leverer sidene, logger IP-adresser på vanlig måte.

## Inneholder

- [Pyodide](https://pyodide.org) (MPL 2.0), Python i nettleseren
- [sql.js](https://sql.js.org) (MIT), SQLite i nettleseren
- Skriftene Schibsted Grotesk og Commit Mono (SIL Open Font License)
