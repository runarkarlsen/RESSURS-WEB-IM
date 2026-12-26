/* EDITOR: gjør kodeblokkene på sidene om til felt der elevene kan endre, kjøre og sjekke kode.
   Alt kjører i nettleseren til eleven. Ingenting sendes til en server.

   <script type="text/plain" class="kode" data-sprak="html">  vanlig kodeblokk
   <div class="prov" data-sprak="css">                          kode som kan endres og kjøres
   <div class="oppgave" data-sprak="python">                    øvelse med automatisk sjekk        */
(() => {
  /* Hjelperne lages i nettsted.js, som må lastes først. */
  const { ROT, side, lag, lager } = window.GREVE;
  const navn = { html: "HTML", css: "CSS", js: "JavaScript", python: "Python", sql: "SQL", bash: "Terminal", powershell: "PowerShell", bat: "Kommandofil", gdscript: "GDScript", tekst: "Tekst" };

  /* ================= fargelegging av kode ================= */
  /* Gjør < og > om til tekst, så koden vises i stedet for å bli kjørt som HTML. */
  const esc = (s) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  /* Hvert språk har noen mønstre: kom = kommentar, str = tekst, ord = nøkkelord, tall, attr = egenskap og
     tag = navn. Fargene står i stil.css som .k-kom, .k-str og så videre. */
  const regler = {
    js: [["kom", /\/\/.*|\/\*[\s\S]*?\*\//], ["str", /`(?:\\[\s\S]|[^`\\])*`|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/], ["ord", /\b(?:let|const|var|function|return|if|else|for|while|do|of|in|new|class|async|await|try|catch|finally|throw|break|continue|true|false|null|undefined|typeof|import|export|from|default|this)\b/], ["tall", /\b\d+(?:\.\d+)?\b/]],
    python: [["kom", /#.*/], ["str", /[fFrR]?(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')/], ["ord", /\b(?:def|return|if|elif|else|for|while|in|not|and|or|is|import|from|as|class|try|except|finally|raise|with|break|continue|pass|True|False|None|lambda|global)\b/], ["tall", /\b\d+(?:\.\d+)?\b/]],
    sql: [["kom", /--.*/], ["str", /'(?:''|[^'])*'/], ["ord", /\b(?:SELECT|FROM|WHERE|AND|OR|NOT|ORDER|BY|ASC|DESC|LIMIT|GROUP|HAVING|JOIN|LEFT|INNER|ON|AS|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|DROP|ALTER|PRIMARY|KEY|FOREIGN|REFERENCES|NULL|UNIQUE|DEFAULT|CHECK|INTEGER|TEXT|REAL|LIKE|IN|BETWEEN|IS|DISTINCT|COUNT|SUM|AVG|MIN|MAX|ROUND)\b/i], ["tall", /\b\d+(?:\.\d+)?\b/]],
    css: [["kom", /\/\*[\s\S]*?\*\//], ["str", /"[^"\n]*"|'[^'\n]*'/], ["ord", /@[\w-]+/], ["attr", /[\w-]+(?=\s*:[^{}]*[;}\n])/], ["tall", /#[0-9a-fA-F]{3,8}\b(?=[^{}]*[;}])|-?\b\d*\.?\d+(?:px|rem|em|%|fr|vh|vw|s|ms|deg|ch)?/], ["tag", /[.#]?[\w-]+(?=[^{};]*\{)/]],
    // GDScript er språket i spillmotoren Godot. @ og $ er merker og noder
    gdscript: [["kom", /#.*/], ["str", /"(?:\\.|[^"\\\n])*"/], ["attr", /[@$]\w+/], ["ord", /\b(?:func|var|const|extends|return|if|elif|else|for|while|in|not|and|or|await|pass|true|false|null|void|int|float|bool)\b/], ["tall", /\b\d+(?:\.\d+)?\b/]],
    // Kommandofiler (.bat): rem er kommentar, %navn% er variabel
    bat: [["kom", /\brem\b.*/], ["str", /"[^"\n]*"/], ["attr", /%[\w~]+%?/], ["ord", /\b(?:echo|set|if|else|for|in|do|goto|pause|exit|cls|choice|robocopy|schtasks|ping|ipconfig|errorlevel)\b/], ["tag", /(?:^|\s)\/[A-Za-z]+/], ["tall", /\b\d+\b/]],
    powershell: [["kom", /#.*/], ["str", /"[^"\n]*"|'[^'\n]*'/], ["attr", /\$[\w.]+/], ["ord", /\b[A-Z][a-z]+-[A-Z][A-Za-z0-9]+\b|\b(?:foreach|if|else|function|param)\b/], ["tag", /(?:^|\s)-[A-Za-z]+\b/], ["tall", /\b\d+(?:\.\d+)?(?:GB|MB)?\b/]],
    bash: [["kom", /#.*/], ["str", /"[^"\n]*"/], ["ord", /^\s*(?:git|python|pip|npm|node|cd|mkdir|code)\b/m]],
  };
  /* Går gjennom koden og pakker hvert treff inn i en span med riktig farge. */
  function farg(kode, sprak) {
    if (sprak === "html") return fargHtml(kode);
    const r = regler[sprak];
    if (!r) return esc(kode);
    const re = new RegExp(r.map(([, x]) => "(" + x.source + ")").join("|"), sprak === "sql" ? "gi" : "gm");
    let ut = "", sist = 0;
    for (const m of kode.matchAll(re)) {
      ut += esc(kode.slice(sist, m.index)) + `<span class="k-${r[m.slice(1).findIndex((g) => g !== undefined)][0]}">${esc(m[0])}</span>`;
      sist = m.index + m[0].length;
    }
    return ut + esc(kode.slice(sist));
  }
  /* HTML må deles opp først, fordi style inneholder CSS og script inneholder JavaScript. */
  function fargHtml(kode) {
    let ut = "", sist = 0;
    for (const m of kode.matchAll(/<!--[\s\S]*?-->|(<style[^>]*>)([\s\S]*?)(?=<\/style>)|(<script[^>]*>)([\s\S]*?)(?=<\/script>)|<!?\/?[a-zA-Z][^<>]*>/g)) {
      ut += esc(kode.slice(sist, m.index));
      if (m[0].startsWith("<!--")) ut += `<span class="k-kom">${esc(m[0])}</span>`;
      else if (m[1] || m[3]) ut += tagg(m[1] || m[3]) + farg(m[2] ?? m[4], m[1] ? "css" : "js");
      else ut += tagg(m[0]);
      sist = m.index + m[0].length;
    }
    return ut + esc(kode.slice(sist));
  }
  /* Farger én tagg: navnet, attributtene og verdiene hver for seg. */
  const tagg = (t) => {
    const [, start, resten] = t.match(/^(<!?\/?[\w-]+)([\s\S]*)$/);
    return `<span class="k-tag">${esc(start)}</span>` + resten.replace(/([\w-]+)(=?)("[^"]*"|'[^']*')?|([<>&/])/g, (_, a, l, s, x) =>
      x ? `<span class="k-tag">${esc(x)}</span>` : `<span class="k-attr">${a}</span>${l}` + (s ? `<span class="k-str">${esc(s)}</span>` : ""));
  };

  /* fjerner tomme linjer og felles innrykk, så sidene kan ha ryddig HTML */
  const rens = (s) => {
    const l = s.replace(/<\\\/script/g, "</script").replace(/^\s*\n|\s+$/g, "").split("\n");
    const inn = Math.min(...l.filter((x) => x.trim()).map((x) => x.match(/^ */)[0].length));
    return l.map((x) => x.slice(inn)).join("\n");
  };
  /* Henter én del av øvelsen, for eksempel start eller fasit. Gir null når delen mangler. */
  const del = (el, klasse) => { const s = el.querySelector(":scope > script." + klasse); return s ? rens(s.textContent) : null; };

  /* ================= selve tekstfeltet ================= */
  /* Feltet består av to lag: et usynlig tekstfelt eleven skriver i, og en fargelagt kopi bak. */
  function kodefelt(sprak, tekst, vedEndring) {
    const lagvis = lag("pre", { "aria-hidden": "true" });
    const ta = lag("textarea", { rows: "3", placeholder: "Skriv koden din her", spellcheck: "false", autocapitalize: "off", autocomplete: "off", wrap: "off", "aria-label": navn[sprak] + "-kode. Trykk Escape og så Tab for å gå ut av feltet." });
    /* Tegn fargene på nytt, og gjør feltet akkurat så høyt som koden. */
    const tegn = () => {
      lagvis.innerHTML = farg(ta.value, sprak) + "\n";
      ta.style.height = "auto"; ta.style.height = ta.scrollHeight + (ta.offsetHeight - ta.clientHeight) + "px";
    };
    /* Tab lager innrykk. Trykker du Escape først, flytter Tab deg videre på siden, så feltet også kan
       brukes uten mus. */
    let slippTab = false;
    ta.addEventListener("input", () => { tegn(); vedEndring(); });
    ta.addEventListener("scroll", () => { lagvis.scrollLeft = ta.scrollLeft; });
    ta.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { slippTab = true; return; }
      if (e.key === "Tab" && !slippTab) {
        e.preventDefault();
        const { selectionStart: a, selectionEnd: b, value: v } = ta, l = v.lastIndexOf("\n", a - 1) + 1;
        /* Shift + Tab fjerner innrykk, Tab setter inn fire mellomrom, og Tab med merket tekst rykker inn
           alle linjene. */
        if (e.shiftKey) { const n = v.slice(l).match(/^ {0,4}/)[0].length; ta.setRangeText("", l, l + n); }
        else if (a === b) ta.setRangeText("    ", a, b, "end");
        else ta.setRangeText(v.slice(l, b).replace(/^/gm, "    "), l, b, "select");
        tegn(); vedEndring();
      } else if (e.key === "Enter" && !e.ctrlKey && !e.metaKey) {
        /* Enter beholder innrykket fra linja over, og øker det etter { eller kolon. */
        const a = ta.selectionStart, linje = ta.value.slice(ta.value.lastIndexOf("\n", a - 1) + 1, a);
        e.preventDefault();
        ta.setRangeText("\n" + linje.match(/^\s*/)[0] + (/[{:]\s*$/.test(linje) && sprak !== "html" ? "    " : ""), a, ta.selectionEnd, "end");
        tegn(); vedEndring();
      }
      slippTab = false;
    });
    const el = lag("div", { class: "felt" }, lagvis, ta);
    ta.value = tekst;
    /* Tegn på nytt når feltet endrer størrelse eller blir synlig. */
    if (window.ResizeObserver) new ResizeObserver(tegn).observe(el);
    return { el, ta, get verdi() { return ta.value; }, set verdi(v) { ta.value = v; tegn(); } };
  }

  /* ================= hjelp når feltet er tomt eller bare har kommentarer ================= */
  /* Mønstre som finner kommentarer, og forklaringer elevene får når all koden står i en kommentar. */
  const kommentar = { html: /<!--[\s\S]*?(?:-->|$)/g, css: /\/\*[\s\S]*?(?:\*\/|$)/g, js: /\/\*[\s\S]*?(?:\*\/|$)|\/\/.*/g, python: /#.*/g, sql: /--.*/g };
  /* Koden uten kommentarer. Brukes i testene, så et ord i en kommentar ikke gjør at et feil svar godtas.
     Mønstrene i «regler» kjenner igjen tekst, så # og // inne i anførselstegn blir stående. */
  const utenKommentar = (kode, sprak) => {
    if (sprak === "html") return kode.replace(/<!--[\s\S]*?-->/g, "");
    const [kom, str] = regler[sprak];
    return kode.replace(new RegExp("(" + kom[1].source + ")|" + str[1].source, "g"), (alt, k) => (k !== undefined ? "" : alt));
  };
  /* Er to startkoder like når vi ser bort fra kommentarer og mellomrom? */
  const likKode = (a, b, sprak) => [a, b].map((x) => utenKommentar(x || "", sprak).replace(/\s+/g, "")).every((x, _, l) => x === l[0]);
  const kTegn = { html: "<!-- og -->", css: "/* og */", js: "// eller /* og */", python: "#", sql: "--" };
  const bareKommentar = (kode, sprak) => !!kode.trim() && !kode.replace(kommentar[sprak], "").trim();
  const kommentarTekst = (sprak) => `Koden din står inne i en kommentar, og da blir den ikke brukt. Fjern ${kTegn[sprak]}, og prøv igjen.`;
  const manglerKode = (kode, sprak) => !kode.trim() ? "Feltet er tomt. Skriv koden din først, og sjekk svaret etterpå." : bareKommentar(kode, sprak) ? kommentarTekst(sprak) : null;

  /* ================= HTML, CSS og JavaScript ================= */
  /* Stopper evige løkker: setter inn en teller i hver løkke. */
  function vaktILokker(kode) {
    /* Leter etter for, while og do, men hopper over kommentarer og tekst. */
    const re = new RegExp([regler.js[0][1].source, regler.js[1][1].source, "\\b(?:for|while)\\s*\\(", "\\bdo\\s*\\{"].join("|"), "g");
    let ut = "", sist = 0, m;
    while ((m = re.exec(kode))) {
      if (/^do/.test(m[0])) { ut += kode.slice(sist, re.lastIndex) + "__vakt();"; sist = re.lastIndex; continue; }
      if (!/^(for|while)/.test(m[0])) continue;
      /* Finn parentesen som avslutter vilkåret. Parenteser inne i tekst teller ikke med. */
      let i = re.lastIndex, dyp = 1, s = null;
      for (; i < kode.length && dyp; i++) {
        const c = kode[i];
        if (s) { if (c === "\\") i++; else if (c === s) s = null; }
        else if ("\"'`".includes(c)) s = c; else if (c === "(") dyp++; else if (c === ")") dyp--;
      }
      const kr = kode.slice(i).match(/^\s*\{/);
      if (kr) { i += kr[0].length; ut += kode.slice(sist, i) + "__vakt();"; sist = i; re.lastIndex = i; }
    }
    return ut + kode.slice(sist);
  }
  /* Filene fetch() kan hente i eksemplene. De finnes bare her. */
  const FILER = { "data/spill.json": [{ tittel: "Fjordracer", pris: 249 }, { tittel: "Trollmarka", pris: 399 }, { tittel: "Elgjakten", pris: 99 }] };
  /* Kjøres inne i forhåndsvisningen. Skrives om til én linje, så linjenumre i feilmeldinger stemmer. */
  function innside(FILER) {
    /* Forhåndsvisningen er en egen, avskjermet side. Den kan bare snakke med oss gjennom meldinger. */
    const send = (t, d) => parent.postMessage({ greve: t, d }, "*");
    const logg = [];
    /* Gjør en verdi om til tekst, omtrent slik konsollen i nettleseren gjør det. */
    const vis = (v, dyp) => {
      if (typeof v === "string") return dyp ? JSON.stringify(v) : v;
      if (v instanceof Error) return v.name + ": " + v.message;
      if (v instanceof Element) return "<" + v.tagName.toLowerCase() + ">";
      if (typeof v === "function") return "funksjon " + v.name;
      if (Array.isArray(v)) return "[" + v.map((x) => vis(x, 1)).join(", ") + "]";
      if (v && typeof v === "object") return dyp > 3 ? "{…}" : v.constructor && v.constructor !== Object ? String(v) : "{ " + Object.entries(v).map(([k, x]) => k + ": " + vis(x, (dyp || 0) + 1)).join(", ") + " }";
      return String(v);
    };
    /* Fang opp det eleven skriver med console.log. Etter 500 linjer sendes ikke mer, så siden ikke henger. */
    for (const n of ["log", "info", "warn", "error", "table"]) console[n] = (...a) => { const s = a.map((x) => vis(x, 0)).join(" "); logg.push(s); if (logg.length < 500) send("logg", { s, feil: n === "error" }); };
    addEventListener("error", (e) => { if (e.message) { send("feil", { s: e.message.replace(/^Uncaught /, ""), linje: e.lineno }); } });
    addEventListener("unhandledrejection", (e) => send("feil", { s: vis(e.reason, 0) }));
    /* En midlertidig localStorage, så eksemplene ikke kan røre det nettstedet selv lagrer. */
    const minne = {};
    const falsk = { getItem: (k) => (k in minne ? minne[k] : null), setItem: (k, v) => { minne[k] = String(v); }, removeItem: (k) => { delete minne[k]; }, clear: () => { for (const k in minne) delete minne[k]; } };
    Object.defineProperty(window, "localStorage", { value: falsk, configurable: true });
    /* fetch svarer med våre egne filer, slipper gjennom vanlige nettadresser, og gir ellers 404. */
    const ekte = window.fetch;
    window.fetch = (u, o) => (FILER[u] ? Promise.resolve(new Response(JSON.stringify(FILER[u]), { status: 200 })) : /^https?:/.test(u) ? ekte(u, o) : Promise.resolve(new Response("", { status: 404 })));
    let t0 = Date.now(), n = 0;
    setInterval(() => { t0 = Date.now(); }, 100);
    /* Kalles i hver runde av en løkke. Har løkka gått i mer enn halvannet sekund uten pause, stoppes den. */
    window.__vakt = () => { if (++n % 500 === 0 && Date.now() - t0 > 1500) throw new Error("Løkka stoppet aldri, så den ble avbrutt."); };
    addEventListener("click", (e) => {
      /* Lenker skal ikke bytte ut forhåndsvisningen. De ruller på siden, åpner en ny fane eller gir en
         beskjed. */
      const a = e.target.closest && e.target.closest("a[href]");
      if (!a || e.defaultPrevented) return;
      e.preventDefault();
      const h = a.getAttribute("href");
      if (h[0] === "#") { const m = document.getElementById(h.slice(1)); if (m) m.scrollIntoView(); }
      else if (/^https?:/.test(h)) window.open(h, "_blank", "noopener");
      else send("logg", { s: "Lenken peker til «" + h + "». Den fila finnes ikke i dette eksempelet.", info: 1 });
    });
    addEventListener("submit", (e) => {
      /* Skjemaer sendes ikke noe sted. Eleven får se hva som ville blitt sendt. */
      if (e.defaultPrevented) return;
      e.preventDefault();
      send("logg", { s: "Skjemaet ble sendt med: " + ([...new FormData(e.target)].map(([k, v]) => k + " = " + v).join(", ") || "ingenting (har feltene name?)"), info: 1 });
    });
    /* Forteller hvor høyt innholdet er, så rammen kan gjøres like høy. */
    const hoyde = () => { const b = document.body; if (b) { const s = getComputedStyle(b); send("hoyde", Math.max(b.getBoundingClientRect().bottom + scrollY + parseFloat(s.marginBottom), b.scrollWidth > innerWidth ? 0 : 0)); } };
    addEventListener("load", () => { hoyde(); new ResizeObserver(hoyde).observe(document.body); setTimeout(() => {
      /* Sier fra når siden er lastet, og om det er noe å se på den. */
      const b = document.body, synlig = b.innerText.trim() || b.querySelector("img,video,audio,input,button,textarea,select,svg,canvas,hr,table,iframe") || [...b.querySelectorAll("*")].some((x) => { const s = getComputedStyle(x), r = x.getBoundingClientRect(); return r.width > 1 && r.height > 1 && (s.backgroundColor !== "rgba(0, 0, 0, 0)" || s.backgroundImage !== "none" || parseFloat(s.borderTopWidth) > 0); });
      send("klar", !synlig);
    }, 30); });
    addEventListener("message", async (e) => {
      /* Her kjøres testene i øvelsene. Hver test er et uttrykk som skal bli sant. */
      if (e.source !== parent || !e.data.sjekk) return;
      const ut = [];
      const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
      const stil = (s, p) => getComputedStyle($(s)).getPropertyValue(p);
      const vent = (ms) => new Promise((r) => setTimeout(r, ms));
      for (const t of e.data.sjekk) {
        try { ut.push(!!(await new Function("$", "$$", "stil", "LOGG", "KODE", "vent", "return (async () => (" + t + "))()")($, $$, stil, logg, e.data.kode, vent))); }
        catch (_) { ut.push(false); }
      }
      send("sjekket", ut);
    });
  }
  /* Gjør funksjonen over om til tekst, og legg den først i dokumentet til eleven. */
  const INNSIDE = "(" + innside.toString().replace(/\s*\n\s*/g, " ") + ")(" + JSON.stringify(FILER) + ")";
  const HODE = `<base href="${ROT}assets/"><script>${INNSIDE}<\/script>`;
  const GRUNNSTIL = "<style>body{font-family:system-ui,sans-serif;line-height:1.5;margin:16px}</style>";
  const trygg = (js) => js.replace(/<\/script/gi, "<\\/script");

  /* Lager et helt HTML-dokument av koden. linjer sier hvor mange linjer vi har lagt til foran, så
     linjenummeret i feilmeldinger blir riktig. */
  function byggDokument(sprak, kode, html) {
    if (sprak === "html") {
      const k = kode.replace(/(<script(?![^>]*src)[^>]*>)([\s\S]*?)(<\/script>)/gi, (_, a, b, c) => a + vaktILokker(b) + c);
      const d = k.match(/^\s*<!doctype[^>]*>/i);
      return { dok: d ? d[0] + HODE + k.slice(d[0].length) : "<!DOCTYPE html>" + HODE + GRUNNSTIL + k, linjer: 0 };
    }
    if (sprak === "css") return { dok: "<!DOCTYPE html>" + HODE + GRUNNSTIL + `<style>${kode.replace(/<\/style/gi, "")}</style>` + (html || ""), linjer: 0 };
    const foran = "<!DOCTYPE html>" + HODE + GRUNNSTIL + (html || "") + "<script>";
    return { dok: foran + trygg(vaktILokker(kode)) + "<\/script>", linjer: foran.split("\n").length - 1 };
  }

  /* Forklaringer på norsk til vanlige feilmeldinger. */
  const jsHjelp = [
    [/is not defined/, "JavaScript kjenner ikke dette navnet. Er det skrevet feil, eller mangler det let/const eller anførselstegn?"],
    [/Unexpected end of input|missing \) after|Unexpected token/, "Noe mangler eller står for mye. Se etter parenteser, krøllparenteser og anførselstegn som ikke er lukket."],
    [/Invalid or unexpected token/, "Ofte betyr dette at et anførselstegn mangler."],
    [/Assignment to constant/, "En const kan ikke få ny verdi. Bruk let hvis verdien skal endre seg."],
    [/of null|null \(/, "Du prøver å bruke noe som ikke finnes. Stemmer navnet i querySelector med det som står i HTML-en?"],
    [/of undefined/, "Verdien er tom (undefined). Finnes egenskapen eller plassen i lista?"],
    [/is not a function/, "Dette er ikke en funksjon. Sjekk stavingen, også store og små bokstaver."],
    [/already been declared/, "Navnet er allerede brukt. Skriv let/const bare første gang."],
  ];

  /* Kjører HTML, CSS og JavaScript i en iframe. sandbox gjør at koden ikke får tilgang til resten av
     siden. */
  function nettKjorer(editor) {
    const ramme = lag("iframe", { sandbox: "allow-scripts allow-modals allow-forms allow-popups", title: "Resultat", loading: "lazy" });
    const pre = lag("pre", { "aria-live": "polite" });
    const erJs = editor.sprak === "js", visSide = !erJs || editor.harHtml;
    const konsoll = lag("div", { class: "konsoll" }, lag("p", { class: "navn" }, "Konsoll"), pre);
    const tomSide = lag("p", { class: "tomside", hidden: true });
    const ut = lag("div", { class: "resultat" }, lag("p", { class: "navn" }, "Resultat"), tomSide, ramme, konsoll);
    /* Ren JavaScript trenger ingen side å vise, så rammen gjøres usynlig og bare konsollen vises. */
    if (!visSide) { ramme.style.cssText = "position:absolute;width:300px;height:10px;opacity:0;pointer-events:none"; ramme.tabIndex = -1; ramme.setAttribute("aria-hidden", "true"); ut.firstChild.hidden = true; }
    const tomt = () => { pre.replaceChildren(erJs ? lag("span", { class: "svak" }, "Tomt. Trykk Kjør for å se hva som skjer.") : ""); konsoll.hidden = !erJs; };
    tomt();
    let klar = null, sjekket = null, linjer = 0, feil = null, forst = true;
    /* Ta imot meldinger fra forhåndsvisningen: høyde, ferdig lastet, svar på tester, utskrift og feil. */
    addEventListener("message", (e) => {
      if (e.source !== ramme.contentWindow || !e.data?.greve) return;
      const { greve: t, d } = e.data;
      if (t === "hoyde" && visSide) ramme.style.height = Math.min(640, Math.max(70, Math.ceil(d))) + "px";
      if (t === "klar") {
        if (visSide) {
          tomSide.hidden = !d; ramme.hidden = !!d;
          tomSide.textContent = bareKommentar(editor.kode, editor.sprak) ? kommentarTekst(editor.sprak) : editor.kode.trim() ? "Koden viser ingenting på siden ennå." : "Resultatet vises her når du har skrevet kode i feltet over.";
        }
        klar?.();
      }
      if (t === "sjekket") sjekket?.(d);
      if (t === "logg" || t === "feil") {
        konsoll.hidden = false;
        if (forst) { pre.replaceChildren(); forst = false; }
        const linje = d.linje && !d.s.includes("Løkka stoppet aldri") ? d.linje - linjer : 0;
        if (t === "feil") feil = d.s;
        pre.append(lag("span", { class: t === "feil" || d.feil ? "feil" : d.info ? "svak" : "" }, d.s + (linje > 0 ? ` (linje ${linje})` : "") + "\n"));
        const h = t === "feil" && jsHjelp.find(([re]) => re.test(d.s));
        if (h) pre.append(lag("span", { class: "hjelp" }, h[1]));
      }
    });
    return {
      ut,
      /* Lag dokumentet, legg det i rammen, og vent til det er lastet (høyst fire sekunder). */
      kjor() {
        tomt(); forst = true; feil = null;
        if (erJs) pre.replaceChildren(lag("span", { class: "svak" }, "Koden kjørte uten å skrive noe ut."));
        const b = byggDokument(editor.sprak, editor.kode, editor.html);
        linjer = b.linjer;
        return new Promise((los) => { klar = los; setTimeout(los, 4000); ramme.removeAttribute("loading"); ramme.hidden = false; tomSide.hidden = true; ramme.srcdoc = b.dok; });
      },
      /* Kjør koden først, og be så forhåndsvisningen om å kjøre testene. */
      async sjekk(tester) {
        await this.kjor();
        const svar = await new Promise((los) => { sjekket = los; setTimeout(() => los(null), 4000); ramme.contentWindow.postMessage({ sjekk: tester.map((t) => t[1]), kode: utenKommentar(editor.kode, editor.sprak) }, "*"); });
        if (!svar) return [[false, "Koden svarte ikke. Se etter en løkke som aldri stopper."]];
        const ut = tester.map(([tekst], i) => [svar[i], tekst]);
        return feil && erJs ? [[false, "Koden skal kjøre uten feilmeldinger"], ...ut] : ut;
      },
    };
  }

  /* ================= Python ================= */
  /* Forklaringer på norsk til feilmeldingene i Python. */
  const pyHjelp = {
    NameError: "Python kjenner ikke dette navnet. Er det skrevet likt begge steder? Mangler det anførselstegn rundt tekst?",
    SyntaxError: "Python forstår ikke linja. Se etter kolon, parentes eller anførselstegn som mangler, gjerne på linja over.",
    IndentationError: "Innrykket stemmer ikke. Linjene inne i if, for, while og def skal ha fire mellomrom foran.",
    TypeError: "To ting av feil type brukes sammen, for eksempel tekst og tall. Kanskje du trenger int(), str() eller en f-streng?",
    ValueError: "Verdien har riktig type, men feil innhold. int(\"hei\") gir for eksempel denne feilen.",
    IndexError: "Du ber om en plass i lista som ikke finnes. Husk at første plass er 0.",
    KeyError: "Nøkkelen finnes ikke i ordboka. Sjekk stavingen.",
    ZeroDivisionError: "Det går ikke an å dele på null.",
    AttributeError: "Objektet har ikke denne metoden eller egenskapen. Sjekk stavingen.",
    FileNotFoundError: "Fila finnes ikke. Sjekk navnet og at fila er laget først.",
    EOFError: "Programmet bruker input() flere ganger enn det er linjer i feltet «Svar til input()».",
  };
  /* Python kjører i en egen «arbeider» ved siden av siden, så nettleseren ikke fryser hvis programmet går
     i ring. Teksten under er koden i arbeideren: først JavaScript som laster Pyodide, og inni den Python
     som kjører elevens program. */
  const PY_ARBEIDER = `
    import { loadPyodide } from "${ROT}assets/pyodide/pyodide.mjs";
    const klar = loadPyodide({ indexURL: "${ROT}assets/pyodide/" }).then((py) => {
      py.runPython(\`
import sys, io, os, shutil, builtins, traceback
# Kjører elevens program, og gir tilbake utskrift, feil og variablene
def _greve_kjor(kode, inndata):
    ut = io.StringIO()
    svar = inndata.split("\\\\n") if inndata else []
    # input() henter svar fra feltet under koden, ett per linje
    def _input(tekst=""):
        if not svar: raise EOFError("ingen flere svar til input()")
        s = svar.pop(0); print(str(tekst) + s); return s
    rom = {"__name__": "__main__", "input": _input}
    gammel = sys.stdout, sys.stderr
    # Fang opp alt som skrives ut
    sys.stdout = sys.stderr = ut
    feil = None
    try:
        exec(compile(kode, "main.py", "exec"), rom)
    except SystemExit: pass
    except BaseException as e:
        navn = type(e).__name__
        # Finn linjenummeret i elevens egen kode
        if isinstance(e, SyntaxError): linje = e.lineno
        else:
            l = [f.lineno for f in traceback.extract_tb(e.__traceback__) if f.filename == "main.py"]
            linje = l[-1] if l else None
        feil = [navn, str(e.msg if isinstance(e, SyntaxError) else e), linje]
    finally:
        sys.stdout, sys.stderr = gammel
    return ut.getvalue(), feil, rom
def greve(kode, ren, inndata, tester):
    # Tom mappe for hver kjøring, så gamle filer ikke påvirker resultatet
    os.makedirs("/tmp/elev", exist_ok=True); os.chdir("/tmp"); shutil.rmtree("/tmp/elev"); os.makedirs("/tmp/elev"); os.chdir("/tmp/elev")
    ut, feil, rom = _greve_kjor(kode, inndata)
    svar = []
    # Navnene testene kan bruke: UT er utskriften, og KODE er koden uten kommentarer
    rom["UT"] = ut; rom["KODE"] = ren
    rom["TEST"] = lambda k, i="": _greve_kjor(k, i)[0]
    rom["KJOR"] = lambda i="": _greve_kjor(kode, i)[0]
    stille = sys.stdout; sys.stdout = io.StringIO()
    for t in tester:
        try: svar.append(bool(eval(t, rom)))
        except BaseException: svar.append(False)
    sys.stdout = stille
    if len(ut) > 20000: ut = ut[:20000] + "\\\\n… (resten er kuttet)"
    import json
    return json.dumps([ut, feil, svar])
\`);
      postMessage({ klar: 1 });
      return py;
    }).catch((e) => postMessage({ lastefeil: String(e) }));
    onmessage = async (e) => { const py = await klar; if (!py) return; postMessage({ start: 1 });
      const f = py.globals.get("greve"); const t = py.toPy(e.data.tester);
      postMessage({ svar: JSON.parse(f(e.data.kode, e.data.ren, e.data.inndata, t)) }); };`;
  /* Bare ett Python-program kjører om gangen. De andre venter i kø. */
  let arbeider = null, ko = Promise.resolve();
  /* Sender koden til arbeideren og venter på svaret. Bruker programmet mer enn åtte sekunder, stoppes
     arbeideren. */
  function pyKjor(kode, inndata, tester, status) {
    const ren = utenKommentar(kode, "python");
    const jobb = () => new Promise((los) => {
      if (location.protocol === "file:") return los({ avbrutt: "Python kan bare kjøre når siden ligger på nett (for eksempel GitHub Pages) eller på en lokal server. De andre språkene virker også når du åpner fila direkte." });
      const ny = !arbeider;
      arbeider ||= new Worker(URL.createObjectURL(new Blob([PY_ARBEIDER], { type: "text/javascript" })), { type: "module" });
      if (ny) status("Starter Python. Første gang tar det noen sekunder …");
      let klokke;
      const slutt = (r, stopp) => { clearTimeout(klokke); if (stopp) { arbeider.terminate(); arbeider = null; } los(r); };
      arbeider.onerror = () => slutt({ avbrutt: "Python kunne ikke startes. Last siden på nytt, eller prøv en annen nettleser." }, true);
      arbeider.onmessage = ({ data }) => {
        if (data.lastefeil) slutt({ avbrutt: "Python kunne ikke lastes: " + data.lastefeil }, true);
        if (data.start) { status("Kjører …"); klokke = setTimeout(() => slutt({ avbrutt: "Programmet brukte mer enn 8 sekunder og ble stoppet. Har du en løkke som aldri slutter?" }, true), 8000); }
        if (data.svar) slutt({ ut: data.svar[0], feil: data.svar[1], svar: data.svar[2] });
      };
      arbeider.postMessage({ kode, ren, inndata, tester });
    });
    return (ko = ko.then(jobb, jobb));
  }
  /* Viser utskrift og feilmeldinger fra Python under feltet. */
  function pyKjorer(editor) {
    const pre = lag("pre", { "aria-live": "polite" }, lag("span", { class: "svak" }, "Trykk Kjør for å se hva programmet skriver ut."));
    const ut = lag("div", { class: "resultat" }, lag("div", { class: "konsoll" }, lag("p", { class: "navn" }, "Utskrift"), pre));
    const status = (s) => pre.replaceChildren(lag("span", { class: "svak" }, s));
    const kjor = async (tester = []) => {
      const r = await pyKjor(editor.kode, editor.inndata, tester, status);
      if (r.avbrutt) { pre.replaceChildren(lag("span", { class: "feil" }, r.avbrutt)); return r; }
      pre.replaceChildren(r.ut || (r.feil ? "" : lag("span", { class: "svak" }, "Programmet kjørte uten å skrive noe ut.")));
      if (r.feil) {
        const [n, m, l] = r.feil;
        pre.append(lag("span", { class: "feil" }, `${n}: ${m}${l ? ` (linje ${l})` : ""}`), pyHjelp[n] ? lag("span", { class: "hjelp" }, pyHjelp[n]) : "");
      }
      return r;
    };
    return {
      ut, kjor: () => kjor(),
      async sjekk(tester) {
        const r = await kjor(tester.map((t) => t[1]));
        if (r.avbrutt) return [[false, r.avbrutt]];
        const l = tester.map(([tekst], i) => [r.svar[i], tekst]);
        return r.feil ? [[false, "Programmet skal kjøre uten feilmeldinger"], ...l] : l;
      },
    };
  }

  /* ================= SQL ================= */
  let sqlMotor = null;
  /* Laster databasemotoren første gang noen kjører SQL, ikke før. */
  const hentSql = () => (sqlMotor ||= new Promise((los, feil) => {
    const s = lag("script", { src: ROT + "assets/sql/sql-wasm-inline.js" });
    s.onload = () => initSqlJs().then(los, feil); s.onerror = feil; document.head.append(s);
  }));
  /* Hver kjøring starter med en ny kopi av øvingsdatabasen, så ingenting kan ødelegges. */
  const nyDb = async (tom) => { const S = await hentSql(), db = new S.Database(); if (!tom) db.run(window.OVINGSDATABASE); db.run("PRAGMA foreign_keys = ON"); return db; };
  /* Gjør svaret fra databasen om til en HTML-tabell. Viser høyst 200 rader. */
  const sqlTabell = ({ columns, values }) => lag("table", {}, lag("thead", {}, lag("tr", {}, ...columns.map((c) => lag("th", {}, c)))),
    lag("tbody", {}, ...values.slice(0, 200).map((r) => lag("tr", {}, ...r.map((v) => lag("td", {}, v === null ? "NULL" : String(v)))))));
  /* Forklaringer på norsk til feilmeldingene fra databasen. */
  const sqlHjelp = [
    [/no such table/, "Tabellen finnes ikke. Sjekk stavingen mot oversikten over databasen."],
    [/no such column/, "Kolonnen finnes ikke. Tekst må ha enkle anførselstegn: 'Tønsberg'."],
    [/syntax error|incomplete input/, "Databasen forstår ikke spørringen. Se på ordet i feilmeldingen, og på det som står rett foran."],
    [/ambiguous/, "Kolonnen finnes i flere tabeller. Skriv tabellnavnet foran, for eksempel spill.id."],
    [/UNIQUE|PRIMARY KEY/, "Verdien finnes fra før, men skal være unik."],
    [/FOREIGN KEY/, "Raden viser til noe som ikke finnes i den andre tabellen, eller noe annet viser til raden."],
    [/NOT NULL/, "En kolonne som må ha verdi, er tom."],
  ];
  function sqlKjorer(editor) {
    const boks = lag("div", { class: "sqlres", "aria-live": "polite" }, lag("p", { class: "svak" }, "Trykk Kjør for å se svaret fra databasen."));
    const ut = lag("div", { class: "resultat" }, lag("p", { class: "navn" }, "Resultat"), boks);
    const kjor = async () => {
      let db;
      try {
        db = await nyDb(editor.tomDb);
        const r = db.exec(editor.kode);
        const endret = db.getRowsModified();
        boks.replaceChildren(...(r.length ? r.flatMap((x) => [sqlTabell(x), lag("p", { class: "svak" }, x.values.length + (x.values.length === 1 ? " rad" : " rader"))])
          : [lag("p", {}, /^\s*select/i.test(editor.kode) ? "Ingen rader passer." : "Utført." + (/insert|update|delete/i.test(editor.kode) && endret ? ` ${endret} ${endret === 1 ? "rad" : "rader"} endret.` : ""))]));
        return { r, db };
      } catch (e) {
        const m = e.message || "Databasen kunne ikke lastes.", h = sqlHjelp.find(([re]) => re.test(m));
        boks.replaceChildren(lag("p", { style: "color:var(--feil)" }, m), h ? lag("p", {}, h[1]) : "");
        return { feil: m };
      }
    };
    return {
      ut, kjor,
      /* SQL har ingen egne tester. Elevens svar sammenlignes med svaret fra løsningsforslaget. etter er en
         spørring som viser tabellen når oppgaven endrer data. */
      async sjekk(_, fasit, etter) {
        const min = await kjor();
        if (min.feil) return [[false, "Spørringen skal kjøre uten feilmeldinger"]];
        const db = await nyDb(editor.tomDb);
        let a = min.r, b = db.exec(fasit);
        try { if (etter) { a = min.db.exec(etter); b = db.exec(etter); } }
        catch { return [[false, "Tabellen eller kolonnene har ikke navnene oppgaven ber om"]]; }
        a = a.at(-1) || { columns: [], values: [] }; b = b.at(-1) || { columns: [], values: [] };
        /* Rekkefølgen på radene betyr bare noe når løsningen bruker ORDER BY. */
        const rekkefolge = /order\s+by/i.test(fasit), tekst = (x) => { const l = x.values.map((r) => JSON.stringify(r)); return (rekkefolge ? l : l.sort()).join(); };
        const hva = etter ? "Tabellen" : "Svaret";
        const l = [];
        if (!etter) l.push([a.columns.length === b.columns.length, `Svaret skal ha ${b.columns.length} ${b.columns.length === 1 ? "kolonne" : "kolonner"}`]);
        l.push([a.values.length === b.values.length, `${hva} skal ha ${b.values.length} ${b.values.length === 1 ? "rad" : "rader"}` + (a.values.length === b.values.length ? "" : `. Nå er det ${a.values.length}`)]);
        l.push([tekst(a) === tekst(b), `Verdiene skal være riktige${rekkefolge ? ", og i riktig rekkefølge" : ""}`]);
        return l;
      },
    };
  }

  /* ================= setter sammen editoren ================= */
  function lagEditor(el, { id, lagre }) {
    const sprak = el.dataset.sprak, start = del(el, "start") ?? "", html = del(el, "html"), inn = del(el, "inndata");
    const l = lagre ? lager.hent("kode:" + id, null) : null, lagret = l && likKode(l.start, start, sprak) ? l.kode : null; /* gammel kode forkastes bare når selve oppgaven er endret */
    /* HTML og CSS vises mens eleven skriver. De andre språkene kjøres med knappen. */
    const live = sprak === "html" || sprak === "css";
    let kjorer, klokke;
    /* Lagre koden, og vent litt etter siste tastetrykk før siden tegnes på nytt. */
    const endret = () => {
      if (lagre) lager.sett("kode:" + id, { start, kode: hoved.verdi });
      if (live) { clearTimeout(klokke); klokke = setTimeout(() => kjorer.kjor(), 350); }
    };
    const hoved = kodefelt(sprak, lagret ?? start, endret);
    const htmlFelt = html !== null ? kodefelt("html", html, endret) : null;
    const innFelt = inn !== null ? lag("textarea", { rows: Math.max(1, inn.split("\n").length), spellcheck: "false" }) : null;
    if (innFelt) innFelt.value = inn;
    /* Det kjørerne trenger å vite. get gjør at de alltid får koden slik den er akkurat nå. */
    const editor = { sprak, harHtml: html !== null, tomDb: el.dataset.database === "tom",
      get kode() { return hoved.verdi; }, get html() { return htmlFelt?.verdi; }, get inndata() { return innFelt?.value ?? ""; } };
    kjorer = sprak === "python" ? pyKjorer(editor) : sprak === "sql" ? sqlKjorer(editor) : nettKjorer(editor);

    /* Har øvelsen HTML i tillegg, får den to faner. */
    const filer = [[navn[sprak], hoved], ...(htmlFelt ? [["HTML", htmlFelt]] : [])];
    const faner = filer.map(([n, f], i) => lag("button", { type: "button", class: "fil", "aria-pressed": String(i === 0), onclick() {
      filer.forEach(([, g], j) => { g.el.hidden = j !== i; faner[j].setAttribute("aria-pressed", String(j === i)); });
      f.verdi = f.verdi;
    } }, n));
    if (htmlFelt) htmlFelt.el.hidden = true;
    const linje = lag("div", { class: "linje" }, ...faner, lag("span", { class: "hoyre" },
      lag("button", { type: "button", class: "liten", onclick() { hoved.verdi = start; if (htmlFelt) htmlFelt.verdi = html; if (innFelt) innFelt.value = inn; endret(); } }, "Nullstill"),
      lag("button", { type: "button", class: "liten hoved", title: "Ctrl + Enter", onclick: () => kjorer.kjor() }, "Kjør")));
    /* Ctrl + Enter gjør det samme som knappen Kjør. */
    const boks = lag("div", { class: "editor" }, linje, hoved.el, htmlFelt?.el,
      innFelt ? lag("label", { class: "inndata" }, "Svar til input(), ett per linje", innFelt) : null, kjorer.ut);
    boks.addEventListener("keydown", (e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); kjorer.kjor(); } });
    /* Vent med å tegne resultatet til feltet nærmer seg skjermen. Da åpner siden raskere. */
    if (live) new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); kjorer.kjor(); } }, { rootMargin: "300px" }).observe(boks);
    return { boks, kjorer, start, get kode() { return hoved.verdi; }, settKode(k) { hoved.verdi = k; endret(); } };
  }

  /* Kodeblokker som bare skal leses: fargelegg dem, og gi dem en Kopier-knapp. */
  document.querySelectorAll("script.kode").forEach((s) => {
    const sprak = s.dataset.sprak || "tekst", kode = rens(s.textContent);
    s.replaceWith(lag("div", { class: "kodeboks" }, lag("pre", { tabindex: "0", html: farg(kode, sprak) }),
      lag("button", { type: "button", class: "liten", onclick() {
        const ferdig = () => { this.textContent = "Kopiert"; setTimeout(() => (this.textContent = "Kopier"), 1500); };
        if (navigator.clipboard) { navigator.clipboard.writeText(kode).then(ferdig); return; }
        /* uten https finnes ikke navigator.clipboard, for eksempel på en lokal webserver */
        const felt = lag("textarea", { style: "position:fixed;opacity:0" }); felt.value = kode; document.body.append(felt); felt.select();
        if (document.execCommand("copy")) ferdig(); felt.remove(); this.focus();
      } }, "Kopier")));
  });

  /* Øvingsterminal: ferdige svar på bestemte kommandoer, for å øve på feilsøking */
  document.querySelectorAll(".terminal").forEach((el) => {
    const svar = {}; let k = null;
    /* data-ledetekst gir en annen ledetekst enn Windows, og betyr at dette er Linux */
    const linux = el.hasAttribute("data-ledetekst"), lede = el.dataset.ledetekst || "C:\\>";
    for (const l of rens(el.querySelector("script").textContent).split("\n")) {
      if (l.startsWith("> ")) svar[(k = l.slice(2).trim())] = []; else svar[k]?.push(l);
    }
    const ut = lag("pre", { "aria-live": "polite", tabindex: "0" }), inn = lag("input", { spellcheck: "false", autocapitalize: "off", autocomplete: "off", "aria-label": "Skriv en kommando", placeholder: "Skriv en kommando, eller hjelp" });
    /* Pil opp og ned henter kommandoer du har skrevet før. */
    const historie = []; let plass = 0;
    ut.append("Øvingsterminal. Trykk Enter for å kjøre.\n");
    inn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp" || e.key === "ArrowDown") { e.preventDefault(); plass = Math.max(0, Math.min(historie.length, plass + (e.key === "ArrowUp" ? -1 : 1))); inn.value = historie[plass] || ""; }
      if (e.key !== "Enter" || !inn.value.trim()) return;
      /* Små bokstaver og enkle mellomrom, så IPCONFIG /ALL og ipconfig /all gir samme svar. Linux skiller på store og små. */
      const skrevet = inn.value.trim(), n = linux ? skrevet.replace(/\s+/g, " ") : skrevet.toLowerCase().replace(/\s+/g, " ").replace(/^ipconfig\/| ?\.exe/, (x) => (x[0] === "i" ? "ipconfig /" : ""));
      historie.push(skrevet); plass = historie.length; inn.value = "";
      if (n === "cls" || n === "clear") return ut.replaceChildren();
      ut.append(lag("b", {}, lede + " " + skrevet), "\n" + (n === "hjelp" || n === "help" ? "Prøv: " + Object.keys(svar).join(", ") + (linux ? ", clear" : ", cls")
        : svar[n] ? svar[n].join("\n") : "Ingen svar på denne kommandoen i øvelsen. Skriv hjelp for å se hva du kan bruke.") + "\n\n");
      ut.scrollTop = ut.scrollHeight;
    });
    el.replaceChildren(ut, lag("label", {}, lede, inn));
  });

  /* Prøvefeltene. Med data-lagre husker nettleseren det eleven skriver. */
  document.querySelectorAll(".prov").forEach((el, i) => {
    el.append(lagEditor(el, { id: side + "#p" + i, lagre: el.hasAttribute("data-lagre") }).boks);
  });

  /* Øvelsene med «Sjekk svaret», hint og løsningsforslag. */
  document.querySelectorAll(".oppgave").forEach((el, i) => {
    const id = "o" + i, fasit = del(el, "fasit"), etter = del(el, "etter");
    /* Hver linje i sjekk er delt av to kolon: forklaringen til eleven, og testen. */
    const tester = (del(el, "sjekk") || "").split("\n").filter((l) => l.includes("::")).map((l) => { const k = l.indexOf("::"); return [l.slice(0, k).trim(), l.slice(k + 2).trim()]; });
    const hint = el.querySelector(":scope > .hint");
    el.prepend(lag("h3", {}, el.dataset.tittel || "Øvelse"));
    const ed = lagEditor(el, { id: side + "#" + id, lagre: true });
    const liste = lag("ul", { class: "sjekkliste", "aria-live": "polite" });
    const sjekk = lag("button", { type: "button", class: "liten hoved", async onclick() {
      sjekk.disabled = true;
      /* Er feltet tomt, eller står alt i en kommentar, får eleven beskjed om det i stedet for en liste med
         feil. */
      const mangler = manglerKode(ed.kode, el.dataset.sprak);
      const svar = mangler ? [[false, mangler]] : await ed.kjorer.sjekk(tester, fasit, etter);
      sjekk.disabled = false;
      const alt = svar.every(([ok]) => ok);
      if (alt) svar.push([true, "Bra jobbet! Øvelsen er løst."]);
      liste.replaceChildren(...svar.map(([ok, t]) => lag("li", { class: ok ? "ok" : "ikke" }, lag("b", {}, mangler ? "Obs:" : ok ? "Riktig:" : "Mangler:"), t)));
      if (alt) window.GREVE.lost(id, el);
    } }, "Sjekk svaret");
    const visFasit = lag("div", { hidden: true });
    const linje = lag("div", { class: "hjelpelinje" }, sjekk,
      hint ? lag("button", { type: "button", class: "liten", onclick() { hint.hidden = !hint.hidden; this.textContent = hint.hidden ? "Vis hint" : "Skjul hint"; } }, "Vis hint") : null,
      lag("button", { type: "button", class: "liten", onclick() { visFasit.hidden = !visFasit.hidden; this.textContent = visFasit.hidden ? "Vis løsningsforslag" : "Skjul løsningsforslag"; } }, "Vis løsningsforslag"));
    visFasit.append(lag("div", { class: "kodeboks" }, lag("pre", { tabindex: "0", html: farg(fasit || "", el.dataset.sprak) })),
      lag("button", { type: "button", class: "liten", onclick() { ed.settKode(fasit); ed.kjorer.kjor(); ed.boks.scrollIntoView({ block: "center" }); } }, "Sett løsningen inn i feltet"));
    el.append(ed.boks, linje, liste);
    if (hint) { hint.hidden = true; el.append(hint); }
    el.append(visFasit);
    if (window.GREVE.erLost(id)) window.GREVE.merkLost(el);
    el.greve = { settKode: ed.settKode, fasit, start: ed.start, sjekk: () => ed.kjorer.sjekk(tester, fasit, etter) }; /* brukes av testene */
  });

  /* oversikt over øvingsdatabasen */
  document.querySelectorAll("details.database").forEach((d) => d.addEventListener("toggle", async () => {
    if (!d.open || d.querySelector(".tabeller")) return;
    const db = await nyDb(), t = lag("div", { class: "tabeller" });
    for (const n of ["spill", "utvikler", "kunde", "salg"]) t.append(lag("div", { class: "sqlres" }, lag("h4", {}, n), sqlTabell(db.exec("SELECT * FROM " + n)[0])));
    d.append(t);
  }));
})();
