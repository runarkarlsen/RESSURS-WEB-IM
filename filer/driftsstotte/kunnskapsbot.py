"""
kunnskapsbot.py - en liten KI-assistent som svarer fra dine egne dokumenter

Bruk:
    python3 kunnskapsbot.py importer fjordtech-dokumenter
    python3 kunnskapsbot.py spor "Hva betyr feilkode F-17?"
    python3 kunnskapsbot.py web

Trenger bare Python og Ollama. Ingenting sendes ut av maskinen.
"""
# Alt dette følger med Python. Det er ikke noe å installere
import html                      # gjør tekst trygg å vise på en nettside
import json                      # lagrer og leser data som tekst
import math                      # regner ut kvadratrot
import sys                       # leser det du skriver etter filnavnet
import urllib.request            # snakker med Ollama over HTTP
import zipfile                   # en .docx er egentlig en zip-fil
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path         # jobber med mapper og filer
from urllib.parse import parse_qs
from xml.etree import ElementTree

# ---------- Innstillinger du kan prøve å endre ----------
OLLAMA = "http://127.0.0.1:11434"   # 127.0.0.1 er alltid «denne maskinen»
SPRAKMODELL = "gemma3:4b"           # skriver svaret
VEKTORMODELL = "bge-m3"             # gjør tekst om til tall, også norsk
LAGER = "lager.json"                # her havner bitene og tallene deres
ORD_PER_BIT = 80                    # hvor lange bitene skal være
OVERLAPP = 20                       # så mange ord går igjen i neste bit
ANTALL_BITER = 3                    # så mange biter får språkmodellen se


def sporr_ollama(sti, data):
    """Sender data til Ollama, og gir tilbake svaret som en ordbok."""
    foresporsel = urllib.request.Request(
        OLLAMA + sti,
        data=json.dumps(data).encode("utf-8"),
        headers={"Content-Type": "application/json"},
    )
    # En treg maskin kan bruke flere minutter, derfor lang ventetid
    with urllib.request.urlopen(foresporsel, timeout=600) as svar:
        return json.load(svar)


# ---------- Del 1: import ----------
def les_fil(fil):
    """Gir tilbake teksten i en fil, eller None hvis vi ikke kan lese typen."""
    endelse = fil.suffix.lower()
    if endelse in (".txt", ".md", ".csv"):
        # errors="replace" gjør at et rart tegn ikke stopper hele importen
        return fil.read_text(encoding="utf-8", errors="replace")
    if endelse == ".docx":
        with zipfile.ZipFile(fil) as pakke:
            rot = ElementTree.fromstring(pakke.read("word/document.xml"))
        # All tekst i Word ligger i elementer som heter w:t, inni avsnitt (w:p)
        w = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
        avsnitt = ["".join(t.text or "" for t in p.iter(w + "t")) for p in rot.iter(w + "p")]
        return "\n".join(avsnitt)
    return None


def del_opp(tekst):
    """Deler teksten i biter som overlapper litt."""
    ord_liste = tekst.split()
    biter = []
    start = 0
    while start < len(ord_liste):
        biter.append(" ".join(ord_liste[start:start + ORD_PER_BIT]))
        # Er vi framme ved slutten, trengs det ikke flere biter
        if start + ORD_PER_BIT >= len(ord_liste):
            break
        # Gå litt kortere enn en hel bit, så ingen setning blir delt i to for godt
        start += ORD_PER_BIT - OVERLAPP
    return biter


def importer(mappe):
    """Leser alle filene i mappa og undermappene, og lager lageret på nytt."""
    lager = []
    # rglob("*") finner alt, også i undermapper
    for fil in sorted(Path(mappe).rglob("*")):
        if not fil.is_file():
            continue
        tekst = les_fil(fil)
        if tekst is None:
            print("Hopper over", fil, "(ukjent filtype)")
            continue
        biter = del_opp(tekst)
        if not biter:
            continue
        # Vektormodellen gir én liste med tall for hver bit
        vektorer = sporr_ollama("/api/embed", {"model": VEKTORMODELL, "input": biter})["embeddings"]
        for bit, vektor in zip(biter, vektorer):
            lager.append({"kilde": str(fil.relative_to(mappe)), "tekst": bit, "vektor": vektor})
        print("Leste", fil, "-", len(biter), "biter")
    Path(LAGER).write_text(json.dumps(lager, ensure_ascii=False), encoding="utf-8")
    print("Ferdig.", len(lager), "biter ligger i", LAGER)


# ---------- Del 2: søk ----------
def likhet(a, b):
    """Hvor like er to vektorer? 1 er helt like, og 0 er ingenting til felles."""
    prikk = sum(x * y for x, y in zip(a, b))
    lengde = math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b))
    return prikk / lengde if lengde else 0


def finn_biter(sporsmal):
    """Finner de bitene som ligner mest på spørsmålet."""
    lager = json.loads(Path(LAGER).read_text(encoding="utf-8"))
    vektor = sporr_ollama("/api/embed", {"model": VEKTORMODELL, "input": [sporsmal]})["embeddings"][0]
    # Gi hver bit poeng, og sorter med den beste først
    med_poeng = [(likhet(vektor, bit["vektor"]), bit) for bit in lager]
    med_poeng.sort(key=lambda par: par[0], reverse=True)
    return med_poeng[:ANTALL_BITER]


# ---------- Del 3: svar ----------
def svar_paa(sporsmal):
    """Finner biter, legger dem i prompten, og lar språkmodellen skrive svaret."""
    funn = finn_biter(sporsmal)
    kontekst = "\n\n".join(f"[{bit['kilde']}]\n{bit['tekst']}" for poeng, bit in funn)
    regler = (
        "Du svarer på spørsmål fra ansatte. Svar kort og på norsk. "
        "Bruk bare utdragene du får. Står ikke svaret der, sier du at du ikke vet det. "
        "Skriv til slutt hvilken fil du brukte."
    )
    svar = sporr_ollama("/api/chat", {
        "model": SPRAKMODELL,
        "messages": [
            {"role": "system", "content": regler},
            {"role": "user", "content": f"Utdrag:\n{kontekst}\n\nSpørsmål: {sporsmal}"},
        ],
        # stream False gir hele svaret på en gang. temperature 0 gir minst variasjon
        "stream": False,
        "options": {"temperature": 0},
    })
    return svar["message"]["content"], funn


# ---------- Del 4: nettsiden ----------
SIDE = """<!DOCTYPE html><html lang="nb"><meta charset="utf-8"><title>Kunnskapsbot</title>
<style>body{{font-family:sans-serif;max-width:42rem;margin:2rem auto;padding:0 1rem}}
input{{width:75%;padding:.6rem}}button{{padding:.6rem 1rem}}pre{{white-space:pre-wrap;background:#eee;padding:1rem}}</style>
<h1>Spør dokumentene</h1>
<form method="post"><input name="sporsmal" aria-label="Spørsmål" required> <button>Spør</button></form>
{innhold}</html>"""


class Nettside(BaseHTTPRequestHandler):
    def vis(self, innhold=""):
        data = SIDE.format(innhold=innhold).encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        # Nettleseren ber om siden
        self.vis()

    def do_POST(self):
        # Noen har skrevet et spørsmål og trykket på knappen
        lengde = int(self.headers.get("Content-Length", 0))
        felt = parse_qs(self.rfile.read(lengde).decode("utf-8"))
        sporsmal = felt.get("sporsmal", [""])[0]
        svar, funn = svar_paa(sporsmal)
        # html.escape gjør at tekst fra dokumentene aldri kan bli til kode på siden
        kilder = "".join(
            f"<details><summary>{html.escape(bit['kilde'])} ({poeng:.2f})</summary><pre>{html.escape(bit['tekst'])}</pre></details>"
            for poeng, bit in funn)
        self.vis(f"<h2>{html.escape(sporsmal)}</h2><pre>{html.escape(svar)}</pre><h3>Dette fikk modellen se</h3>{kilder}")


# ---------- Start ----------
def hoved():
    if len(sys.argv) == 3 and sys.argv[1] == "importer":
        importer(sys.argv[2])
    elif len(sys.argv) == 3 and sys.argv[1] == "spor":
        svar, funn = svar_paa(sys.argv[2])
        print(svar)
        print("\nDette fikk modellen se:")
        for poeng, bit in funn:
            print(f"  {poeng:.2f}  {bit['kilde']}")
    elif len(sys.argv) == 2 and sys.argv[1] == "web":
        # 127.0.0.1 betyr at bare denne maskinen kan åpne siden
        print("Åpne http://127.0.0.1:8000 i nettleseren. Stopp med Ctrl+C")
        HTTPServer(("127.0.0.1", 8000), Nettside).serve_forever()
    else:
        print(__doc__)


# Kjør bare når fila startes direkte, ikke når en test henter funksjonene
if __name__ == "__main__":
    hoved()
