/* BEGREPSTRENEREN: ordene, og programmet som øver deg i dem.

   Vil du legge til et ord? Skriv en ny linje under riktig tema:   Ord = forklaring
   En linje som starter med #, er et nytt tema:                   # Fag | Tema | siden der det forklares
   Resten ordner programmet selv. */
const BEGREPER = `
# Programmering | Databaser | sql/lage-tabeller.html
Tabell = Rader og kolonner med data om samme type ting
Rad = Én oppføring, for eksempel én elev. Heter også post eller record
Kolonne = Én egenskap alle har, for eksempel navn eller fødselsår. Heter også felt
Primærnøkkel = En verdi som er unik, så vi alltid treffer riktig oppføring. Forkortes PK
Fremmednøkkel = Peker til den unike verdien i en annen tabell. Forkortes FK
Skjema = Beskrivelsen av hvilke tabeller og kolonner som finnes, og hva de kan inneholde
Én-til-mange = Én utvikler har laget flere spill, men hvert spill har bare én utvikler
Mange-til-mange = En elev har flere fag, og hvert fag har flere elever
Koblingstabell = En ekstra tabell som løser at mange hører sammen med mange
ER-diagram = En tegning av tabellene og hvordan de henger sammen
SQL = Språket vi bruker for å spørre og endre i en database
CRUD = De fire tingene du kan gjøre med data: lage, lese, endre og slette
JOIN = Setter sammen rader fra to tabeller ved hjelp av nøklene

# Programmering | Nett og arkitektur | prosjekt/muntlig.html
Frontend = Det brukeren ser og trykker på. Kjører i nettleseren
Backend = Det som skjer på serveren, der brukeren ikke ser det
Tre lag = Å dele en løsning i utseende, regler og lagring
HTTP = Reglene nettleseren og webserveren snakker etter
JSON = Et tekstformat for data med krøllparenteser, brukt mellom programmer
API = En avtalt måte et program kan spørre et annet på
REST = En vanlig stil der hver ting har sin egen adresse, og metoden sier hva du vil gjøre
Endepunkt = Én bestemt adresse du kan spørre, for eksempel /api/elever
GET = Metoden for å hente noe uten å endre det
POST = Metoden for å sende inn noe nytt
Statuskode = Et tall som forteller hvordan det gikk. 200 er bra, 404 er ikke funnet
Klient = Programmet som ber om noe, for eksempel nettleseren

# Programmering | Kode og Git | python/kom-i-gang.html
Variabel = Et navn som peker på en verdi
Datatype = Hva slags verdi det er, som heltall, tekst eller sant og usant
Streng = Tekst i kode, skrevet i anførselstegn
Boolsk verdi = Noe som bare kan være sant eller usant
Liste = Flere verdier i rekkefølge, der den første har nummer 0
Ordbok = Verdier du slår opp med en nøkkel i stedet for et nummer
Løkke = Kode som gjentas, for eksempel én gang for hvert navn
Funksjon = En kodeblokk med navn, som kan brukes om igjen
Parameter = Det en funksjon får inn for å gjøre jobben sin
Returverdi = Det en funksjon gir tilbake når den er ferdig
Algoritme = En oppskrift, steg for steg, som løser et problem
Git = Holder styr på alle utgaver av koden, og hvem som endret hva
Repository = Mappa med koden og hele historien dens
Commit = Et lagret punkt i historien, med en melding om hva du gjorde
Push = Sender dine lagrede endringer opp til for eksempel GitHub
Pull = Henter ned endringene andre har gjort
Gren = En egen kopi der du kan prøve noe uten å ødelegge resten. Heter branch på engelsk
Merge = Slår sammen to utgaver til én

# Programmering | Sikker kode | sql/sikkerhet.html
SQL-injeksjon = En angriper skriver databasekode i et skjemafelt, og får den kjørt
Parametrisert spørring = Holder koden og det brukeren skriver fra hverandre, så ingen kan smugle inn kommandoer
XSS = Fremmed JavaScript blir lagt inn på en side, og kjører hos andre besøkende
Hashing = Gjør et passord om til en fast rekke tegn som ikke kan regnes tilbake
Salt = Tilfeldige tegn som legges til før passordet blir gjort om, så to like passord får ulikt resultat
Argon2 = En treg metode for å lagre passord, laget for å gjøre gjetting dyrt. bcrypt er en eldre slektning
HTTPS = Vanlig nettrafikk, men kryptert, så ingen kan lese eller endre den underveis
Validering = Å sjekke at det brukeren skriver, er gyldig før det brukes
Autentisering = Å bevise hvem du er
Autorisasjon = Å avgjøre hva du har lov til etter at du er logget inn
Token = Et digitalt armbånd du får ved innlogging, så du slipper å vise passordet hver gang
Hastighetsgrense = Stopper den som prøver for mange ganger på kort tid. Heter rate limiting på engelsk

# Driftsstøtte | Nettverk | teknologi/nettverk.html
LAN = Nettverket på ett sted, for eksempel hjemme eller på skolen
WAN = Nettverk som binder sammen steder langt fra hverandre. Internett er det største
IP-adresse = Nummeret som forteller hvor i nettet en enhet er
MAC-adresse = Nummeret nettverkskortet har fra fabrikken. Gjelder bare i lokalnettet
Subnettmaske = Viser hvilken del av adressen som er nettet, og hvilken som er maskinen
CIDR = Kort skrivemåte for størrelsen på et nett, som /24
Gateway = Utgangen fra nettet ditt. Dit går alt som skal et annet sted
SSID = Navnet på det trådløse nettet
Broadcast = En melding til alle i samme nett
Unicast = En melding til én bestemt mottaker
Forsinkelse = Tiden en pakke bruker på veien, målt i millisekunder. Heter latency på engelsk
Båndbredde = Hvor mye data som får plass per sekund, målt i Mbit/s
ISP = Firmaet som gir deg tilgang til internett
NAT = Lar mange enheter dele én offentlig adresse
Privat adresse = Starter med 10, 172.16 til 172.31, eller 192.168, og virker ikke ute på internett
Loopback = 127.0.0.1, som alltid betyr «meg selv»

# Driftsstøtte | DHCP og DNS | drift/protokoller.html
DHCP = Deler ut adresser automatisk til dem som kobler seg på
DORA = De fire meldingene når en PC får adresse: finne, tilby, be om og bekrefte
Scope = Området med adresser som kan deles ut
Leietid = Hvor lenge en utdelt adresse gjelder før den må fornyes
Reservasjon = Samme maskin får alltid samme adresse, styrt av MAC-nummeret
DHCP-relay = Sender forespørselen videre når tjeneren står i et annet nett
APIPA = En adresse på 169.254, som Windows lager selv når den ikke får svar
DNS = Oversetter navn til adresser
A-post = Oversetter et navn til en IPv4-adresse
CNAME = Et kallenavn som peker til et annet navn
MX-post = Forteller hvilken server som tar imot meldinger for et domene
TTL = Hvor lenge et svar kan huskes før det må hentes på nytt
DNSSEC = Signerer svarene, så du kan se at ingen har forfalsket dem

# Driftsstøtte | Utstyr og oppdeling | drift/segmentering.html
Svitsj = Kobler enheter i samme nett, og sender etter MAC-adresse
Ruter = Sender pakker mellom ulike nett, etter IP-adresse
Lag 3-svitsj = Kobler enheter i samme nett, men kan også rute mellom nett
Aksesspunkt = Kobler trådløse enheter til kabelnettet
Brannmur = Slipper gjennom eller stopper trafikk etter regler
Tilstandsbrannmur = Husker hvem som startet samtalen, og slipper bare inn svar på noe du har spurt om
VLAN = Deler én svitsj i flere nett som ikke ser hverandre
802.1Q = Merkelappen som viser hvilket virtuelt nett en ramme hører til
Access-port = Porten til én PC, som hører til ett virtuelt nett
Trunk = Kabelen som frakter flere virtuelle nett mellom svitsjer
802.1X = Krever innlogging før porten eller det trådløse nettet slipper deg inn
ACL = En liste med regler for hvem som får sende hva til hvem
VPN = En kryptert tunnel gjennom et nett du ikke stoler på
WireGuard = En moderne og rask tunnelprotokoll. OpenVPN og IPsec er alternativer
IDS = Oppdager mistenkelig trafikk og varsler, men stopper den ikke
IPS = Oppdager mistenkelig trafikk og stopper den

# Driftsstøtte | Protokoller og porter | drift/protokoller.html
TCP = Sjekker at alt kommer fram i riktig rekkefølge
UDP = Sender uten å sjekke. Brukes når fart er viktigst, som i samtaler og spill
Treveis håndtrykk = SYN, SYN-ACK og ACK, før to maskiner begynner å snakke
Port 22 = SSH, sikker styring av en maskin på avstand
Port 25 = SMTP, sending av e-post mellom servere
Port 53 = DNS, oppslag av navn
Port 67 og 68 = DHCP, utdeling av adresser
Port 80 = HTTP, nettsider uten kryptering
Port 443 = HTTPS, nettsider med kryptering
Port 3389 = RDP, fjernskrivebord i Windows
Port 445 = SMB, delte mapper i Windows
OSI-modellen = Sju lag som forklarer veien fra kabel til program
Lag 1 = Det fysiske: kabler, lys og radiobølger
Lag 2 = Datalink: svitsjer og MAC-adresser
Lag 3 = Nettverk: rutere og IP-adresser
Lag 4 = Transport: TCP, UDP og porter
Lag 7 = Applikasjon: det programmene snakker, som HTTP og DNS

# Driftsstøtte | Feilsøking og domene | drift/domene.html
ipconfig = Viser adressen, gatewayen og DNS-tjeneren din i Windows
ping = Spør om en maskin svarer, og hvor lang tid det tar
tracert = Viser hver ruter på veien til målet
nslookup = Spør en DNS-tjener om et navn
netstat = Viser hvilke forbindelser og porter maskinen har åpne
arp = Viser hvilken MAC-adresse som hører til en IP-adresse i nettet
Active Directory = Katalogen med brukere, maskiner og grupper i et Windows-nett
Domenekontroller = Serveren som har katalogen, og godkjenner innlogging
OU = Mappe i katalogen, brukt for å ordne og styre
Gruppepolicy = Innstillinger som sendes ut til mange maskiner eller brukere på en gang
Kerberos = Innlogging med billetter. Feiler hvis klokkene går mer enn fem minutter ulikt
Virtuell maskin = En datamaskin laget av programvare, inni en annen
Hypervisor = Programmet som deler én fysisk maskin mellom flere virtuelle
Kontrollpunkt = Et øyeblikksbilde av en virtuell maskin, som du kan gå tilbake til

# Driftsstøtte | Sikkerhet | drift/sikkerhet.html
Konfidensialitet = Bare de som skal se det, får se det
Integritet = Ingen har endret det uten lov
Tilgjengelighet = Det virker når du trenger det
NSM = Myndigheten som gir råd om sikkerhet til norske virksomheter
Grunnprinsippene = Fire deler: kartlegge, beskytte, oppdage, og håndtere og gjenopprette
ROS-analyse = Å kartlegge hva som kan gå galt, og hvor sårbar dere er
Risiko = Hvor sannsynlig det er, sammen med hvor ille det blir
Phishing = Falske meldinger som skal lure deg til å gi fra deg noe eller klikke
Skadevare = Fellesnavn på programmer som er laget for å gjøre skade
Løsepengevirus = Låser filene dine, og krever betaling for å åpne dem
DDoS = Veldig mange maskiner spør på en gang, så tjenesten går ned
Sosial manipulering = Å lure mennesker i stedet for maskiner
Innsidetrussel = Faren fra noen som allerede har tilgang, med vilje eller ved et uhell
Nulldagssårbarhet = Et hull leverandøren ikke har rukket å tette
Mann i midten = Noen plasserer seg mellom to som snakker sammen, og lytter eller endrer
Flerfaktor = Innlogging med to ulike typer bevis, som noe du vet og noe du har
Minste privilegium = Ingen har mer tilgang enn jobben krever
3-2-1-regelen = Tre utgaver, på to typer lagring, og én et annet sted
RPO = Hvor mye arbeid dere tåler å miste, målt i tid
RTO = Hvor lenge dere tåler å være nede

# Driftsstøtte | Bærekraft | drift/gronn-drift.html
Sirkulær økonomi = Ting repareres, brukes om igjen og blir til noe nytt
Lineær økonomi = Produser, bruk og kast
Virtualisering = Flere servere deler én fysisk maskin, så færre må stå på
Konsolidering = Å samle det som er spredt på mange halvtomme servere, på færre
PUE = All strøm til datasenteret delt på strømmen til selve utstyret. 1,0 er perfekt
Tilbakeslagseffekt = Noe blir billigere å bruke, og derfor bruker vi mer av det
TCO Certified = Merke som stiller krav til miljø og arbeidsforhold når utstyr lages. EPEAT er et liknende
WEEE-direktivet = EU-reglene for innsamling av elektronisk avfall
Elretur = Et av selskapene som samler inn elektronisk avfall i Norge. Renas er et annet
Grønnvasking = Å virke mer miljøvennlig enn man er

# Brukerstøtte | Personvern | teknologi/personvern.html
Personopplysning = Alt som kan knyttes til en bestemt person, også indirekte
Særlige kategorier = Opplysninger som krever ekstra vern, som helse, religion og etnisitet
GDPR = Personvernreglene i EU og EØS fra 2018. Er norsk lov gjennom personopplysningsloven
Formålsbegrensning = Opplysninger samlet inn til én ting, skal ikke brukes til noe annet
Dataminimering = Ikke samle inn mer enn dere trenger
Lagringsbegrensning = Slett når dere ikke trenger det lenger
Ansvarlighet = Dere må kunne vise at dere følger reglene
Behandlingsgrunnlag = Den lovlige grunnen til å bruke opplysningene. Det finnes seks
Samtykke = Et frivillig ja, som du kan trekke tilbake når som helst
Berettiget interesse = Virksomheten har en god grunn som veier tyngre enn ulempen for den det gjelder
Behandlingsansvarlig = Den som bestemmer hvorfor og hvordan opplysningene brukes
Databehandler = Den som behandler opplysninger på oppdrag, for eksempel en skyleverandør
Databehandleravtale = Kontrakten om hva en leverandør har lov til å gjøre med opplysningene
Personvernombud = Rådgiveren som passer på at virksomheten følger reglene. DPO på engelsk
DPIA = Vurdering av følgene for folk, gjort før man starter noe med høy risiko
Datatilsynet = Myndigheten som passer på at personvernreglene blir fulgt i Norge
Innsyn = Retten til å få vite hva noen har lagret om deg
Sletting = Retten til å få opplysninger fjernet når det ikke er grunn til å ha dem lenger
Dataportabilitet = Retten til å ta med seg opplysningene sine til en annen tjeneste
72 timer = Fristen for å melde fra til tilsynet etter et brudd på personvernet

# Brukerstøtte | Kunstig intelligens | bruker/ki.html
Maskinlæring = Programmet finner mønstre i eksempler, i stedet for å følge regler noen har skrevet
Generativ KI = Lager nytt innhold, som tekst, bilder og lyd
Språkmodell = Regner ut hvilket ord som passer best som det neste
Hallusinasjon = Modellen finner på noe som høres riktig ut
Skjevhet = Systematiske feil som rammer noen grupper mer enn andre. Heter bias på engelsk
Svart boks = Et system der ingen kan forklare hvorfor svaret ble slik
Sentimentanalyse = Å la et program gjette om en tekst er positiv eller negativ
RAG = Søker først i egne dokumenter, og lar modellen svare ut fra det den fant
KI-forordningen = EU-regler som blir strengere jo større skade systemet kan gjøre
Automatisert avgjørelse = En maskin bestemmer noe viktig om deg. Du har som regel rett til at et menneske ser på det
Mørke mønstre = Design som lurer deg til å velge noe du ellers ikke ville valgt

# Brukerstøtte | Kundebehandling | bruker/rollen.html
Intern bruker = En kollega som trenger hjelp
Kunde = En utenfra som betaler for tjenesten
Proaktiv = Å gjøre noe før problemet kommer
Reaktiv = Å gjøre noe etter at problemet har kommet
Førstelinje = De som tar imot saken og løser det vanligste
Andrelinje = Spesialister som får sakene de første ikke klarer
Eskalering = Å sende en sak videre til noen med mer kunnskap eller myndighet
SLA = Avtalen om hvor raskt kunden skal få svar og hjelp
Hendelse = Noe som virket, virker ikke lenger, og må i gang igjen
Problem = Den egentlige årsaken bak én eller flere hendelser
Klarspråk = Språk som mottakeren forstår. Et krav i offentlig sektor etter språkloven fra 2022
Jeg-budskap = Å si hvordan du opplever noe, i stedet for å angripe den andre
Kompromiss = Begge gir litt, og ingen får alt
Aktiv lytting = Å gjenta med egne ord, så den andre vet at du har forstått

# Brukerstøtte | Arbeidsliv og etikk | bruker/etikk.html
HMS = Helse, miljø og sikkerhet på arbeidsplassen
Arbeidsmiljøloven = Loven om arbeidstid, trygghet og rettigheter på jobb
Internkontroll = At virksomheten jevnlig sjekker at den følger reglene, og kan vise det
Arbeidstilsynet = Myndigheten som kontrollerer at arbeidsplasser er forsvarlige
Medvirkning = De ansatte skal være med når noe endres, også når det gjelder nye datasystemer
Verneombud = Den ansatte velger til å passe på arbeidsmiljøet
Ergonomi = Å tilpasse arbeidsplassen til kroppen
20-20-20 = Hvert 20. minutt ser du på noe seks meter unna i 20 sekunder
Taushetsplikt = Du skal ikke fortelle videre det du får vite om folk på jobb
Tjenestevei = Å ta saken med nærmeste leder først
Varsling = Å si fra om alvorlige forhold på jobben, med vern mot gjengjeldelse

# Produksjon og historiefortelling | Bilde og film | produksjon/komposisjon.html
Tredjedelsregelen = Legg motivet på linjene som deler bildet i ni ruter
Dybdeskarphet = Hvor mye av bildet foran og bak motivet som er skarpt
Lukkertid = Hvor lenge kameraet slipper inn lys. Bestemmer om bevegelse blir skarp
ISO = Hvor følsomt kameraet er for lys. Høyt tall gir mer korn
Hvitbalanse = Innstillingen som gjør at hvitt ser hvitt ut i ulikt lys
Froskeperspektiv = Sett nedenfra, så den som filmes virker større
Fugleperspektiv = Sett ovenfra, så den som filmes virker mindre
Totalbilde = Viser hele stedet, så publikum vet hvor vi er
Storyboard = Tegnede ruter som viser filmen bilde for bilde før opptak
B-roll = Ekstra klipp som viser det det snakkes om

# Produksjon og historiefortelling | Fortelling og påvirkning | produksjon/dramaturgi.html
Anslag = Åpningen som skal få deg til å bli
Vendepunkt = Øyeblikket der historien skifter retning
Klimaks = Der konflikten er på det sterkeste
Etos = Overbeviser ved at avsenderen virker til å stole på
Patos = Overbeviser gjennom følelser
Logos = Overbeviser med fakta og fornuft
Målgruppe = De du lager noe for
Synopsis = Kort sammendrag av hele historien før manus skrives
Opphavsrett = Den som har laget noe, bestemmer over bruken av det
Creative Commons = Lisenser der den som har laget noe, sier ja til bruk på bestemte vilkår
`;

(() => {
  const plass = document.getElementById("trener");
  if (!plass) return;

  /* ---- Les ordene ---- */
  const alle = [];
  let tema = null;
  for (const linje of BEGREPER.split("\n")) {
    if (linje.startsWith("# ")) {
      const [fag, navn, side] = linje.slice(2).split("|").map((d) => d.trim());
      tema = { fag, navn, side };
    } else if (linje.includes(" = ")) {
      /* Del bare på det første likhetstegnet, så forklaringen kan inneholde flere */
      const i = linje.indexOf(" = ");
      alle.push({ ord: linje.slice(0, i).trim(), svar: linje.slice(i + 3).trim(), tema });
    }
  }

  /* ---- Små hjelpere ---- */
  const lag = (tagg, egenskaper = {}, ...barn) => {
    const el = document.createElement(tagg);
    for (const [k, v] of Object.entries(egenskaper)) {
      if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) el.setAttribute(k, v === true ? "" : v);
    }
    el.append(...barn.filter((b) => b != null));
    return el;
  };
  /* Bytter plass på alt i lista, helt tilfeldig */
  const stokk = (liste) => {
    const ny = [...liste];
    for (let i = ny.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ny[i], ny[j]] = [ny[j], ny[i]];
    }
    return ny;
  };

  /* ---- Husk hva eleven kan ----
     Hvert ord har et tall fra 0 til 3. Riktig gir ett opp, feil gir 0. På 3 regnes ordet som lært.
     Tallene ligger bare i denne nettleseren. try og catch gjør at siden virker uten lagring også. */
  const LAERT = 3;
  const nokkel = (b) => b.tema.navn + "/" + b.ord;
  let boks = {};
  try { boks = JSON.parse(localStorage.getItem("greve:begreper")) || {}; } catch {}
  const niva = (b) => boks[nokkel(b)] || 0;
  const noter = (b, riktig) => {
    boks[nokkel(b)] = riktig ? Math.min(LAERT, niva(b) + 1) : 0;
    try { localStorage.setItem("greve:begreper", JSON.stringify(boks)); } catch {}
    visFremdrift();
  };

  /* ---- Menyene øverst ---- */
  const fagene = [...new Set(alle.map((b) => b.tema.fag))];
  const velgFag = lag("select", { onchange: () => { fyllTema(); start(); } },
    lag("option", { value: "" }, "Alle fag"), ...fagene.map((f) => lag("option", {}, f)));
  const velgTema = lag("select", { onchange: () => start() });
  const velgMate = lag("select", { onchange: () => start() },
    lag("option", { value: "kort" }, "Kort: se ordet, husk forklaringen"),
    lag("option", { value: "snudd" }, "Snudde kort: se forklaringen, husk ordet"),
    lag("option", { value: "quiz" }, "Quiz: ti spørsmål"),
    lag("option", { value: "liste" }, "Liste: les alle"));
  function fyllTema() {
    const navn = [...new Set(alle.filter((b) => !velgFag.value || b.tema.fag === velgFag.value).map((b) => b.tema.navn))];
    velgTema.replaceChildren(lag("option", { value: "" }, "Alle temaer"), ...navn.map((n) => lag("option", {}, n)));
  }
  const utvalg = () => alle.filter((b) => (!velgFag.value || b.tema.fag === velgFag.value) && (!velgTema.value || b.tema.navn === velgTema.value));

  /* ---- Fremdriften ---- */
  const maler = lag("progress", { "aria-label": "Lærte ord" });
  const maltekst = lag("span");
  function visFremdrift() {
    const u = utvalg(), n = u.filter((b) => niva(b) >= LAERT).length;
    maler.max = u.length; maler.value = n;
    maltekst.textContent = `${n} av ${u.length} lært`;
  }
  const nullstill = lag("button", { class: "liten", onclick: () => {
    if (!confirm("Vil du begynne på nytt med ordene i utvalget?")) return;
    for (const b of utvalg()) delete boks[nokkel(b)];
    try { localStorage.setItem("greve:begreper", JSON.stringify(boks)); } catch {}
    start();
  } }, "Begynn på nytt");

  const scene = lag("div", { class: "scene", "aria-live": "polite" });
  const lesMer = (b) => lag("a", { href: b.tema.side }, "Les mer");

  /* ---- Kort ---- */
  let forrige = null;
  function nesteKort() {
    const u = utvalg(), igjen = u.filter((b) => niva(b) < LAERT);
    if (!igjen.length) {
      scene.replaceChildren(lag("p", { class: "ord" }, "Du kan alle!"),
        lag("p", {}, "Prøv quizen, velg et annet tema, eller forklar tre av ordene høyt for noen."));
      return;
    }
    /* Ta ord med lavest nivå først, men ikke det samme to ganger på rad */
    const kandidater = igjen.length > 1 ? igjen.filter((b) => b !== forrige) : igjen;
    const lavest = Math.min(...kandidater.map(niva));
    const b = (forrige = stokk(kandidater.filter((x) => niva(x) === lavest))[0]);
    const snudd = velgMate.value === "snudd";
    const svar = lag("div", { class: "svaret", hidden: true },
      lag("p", { class: snudd ? "ord" : "" }, snudd ? b.ord : b.svar), lesMer(b));
    const knapper = lag("div", { class: "knapper" });
    const vis = lag("button", { class: "liten hoved", onclick: () => {
      svar.hidden = false;
      const kunne = lag("button", { class: "liten hoved", onclick: () => { noter(b, true); nesteKort(); } }, "Jeg kunne den");
      knapper.replaceChildren(kunne, lag("button", { class: "liten", onclick: () => { noter(b, false); nesteKort(); } }, "Øv mer"));
      kunne.focus();
    } }, "Vis svaret");
    knapper.append(vis);
    scene.replaceChildren(lag("p", { class: "merkelapp" }, b.tema.navn),
      lag("p", { class: snudd ? "" : "ord" }, snudd ? b.svar : b.ord),
      lag("p", { class: "hjelp" }, snudd ? "Hvilket ord er dette?" : "Si forklaringen høyt med egne ord før du ser etter."), svar, knapper);
    /* Flytt bare markøren hit når eleven allerede er i gang, så siden ikke hopper ved start */
    if (scene.dataset.igang) vis.focus();
    scene.dataset.igang = "ja";
  }

  /* ---- Quiz ---- */
  function quiz() {
    const u = utvalg(), sporsmal = stokk(u).slice(0, 10), bom = [];
    let nr = 0;
    function neste() {
      if (nr === sporsmal.length) {
        scene.replaceChildren(lag("p", { class: "ord" }, `${nr - bom.length} av ${nr} riktige`),
          bom.length ? lag("p", {}, "Se på disse en gang til:") : lag("p", {}, "Ingen feil. Sterkt!"),
          lag("dl", {}, ...bom.flatMap((b) => [lag("dt", {}, b.ord), lag("dd", {}, b.svar)])),
          lag("div", { class: "knapper" }, lag("button", { class: "liten hoved", onclick: quiz }, "Ti nye")));
        return;
      }
      const b = sporsmal[nr];
      /* Gale svar fra samme tema er vanskeligst. Er det for få, fyller vi på fra resten */
      const samme = stokk(alle.filter((x) => x !== b && x.tema === b.tema)).slice(0, 3);
      const melding = lag("div", { class: "svaret", hidden: true });
      const svar = stokk([b, ...samme]).map((x) => {
        const knapp = lag("button", { class: "valg", onclick: () => {
          const riktig = x === b;
          noter(b, riktig);
          if (!riktig) bom.push(b);
          for (const k of svar) { k.disabled = true; if (k.dataset.riktig) k.classList.add("riktig"); }
          if (!riktig) knapp.classList.add("galt");
          const videre = lag("button", { class: "liten hoved", onclick: () => { nr++; neste(); } }, nr + 1 === sporsmal.length ? "Se resultatet" : "Neste");
          melding.replaceChildren(lag("p", {}, riktig ? "Riktig!" : `Ikke helt. Det du valgte, er «${x.ord}».`), videre);
          melding.hidden = false; videre.focus();
        }, "data-riktig": x === b && "1" }, x.svar);
        return knapp;
      });
      scene.replaceChildren(lag("p", { class: "merkelapp" }, `Spørsmål ${nr + 1} av ${sporsmal.length}: ${b.tema.navn}`),
        lag("p", { class: "ord" }, b.ord), lag("div", { class: "valgene" }, ...svar), melding);
    }
    neste();
  }

  /* ---- Liste ---- */
  function liste() {
    const deler = [];
    let sist = null;
    for (const b of utvalg()) {
      if (b.tema !== sist) { sist = b.tema; deler.push(lag("h3", {}, lag("a", { href: b.tema.side }, b.tema.navn)), lag("dl")); }
      deler.at(-1).append(lag("dt", {}, b.ord), lag("dd", {}, b.svar));
    }
    scene.replaceChildren(...deler);
  }

  function start() {
    visFremdrift();
    delete scene.dataset.igang;
    ({ kort: nesteKort, snudd: nesteKort, quiz, liste })[velgMate.value]();
  }

  fyllTema();
  plass.replaceChildren(
    lag("div", { class: "valgrad" }, lag("label", {}, "Fag", velgFag), lag("label", {}, "Tema", velgTema), lag("label", {}, "Slik vil jeg øve", velgMate)),
    lag("div", { class: "fremdriftsrad" }, maler, maltekst, nullstill), scene);
  start();
})();
