/* NETTSTED: tegner topp, meny, søk, spørsmål og fremdrift på hver side.
   Kodefeltene ligger i editor.js. Vanligvis trenger du bare å endre innhold.js. */
(() => {
  /* Adressen til hovedmappa. Regnes ut fra hvor dette skriptet ligger, så lenkene virker både på GitHub
     Pages og på en egen webserver. */
  const ROT = new URL("../", document.currentScript.src).href;
  /* Alt innholdet i menyen kommer fra innhold.js. */
  const D = window.INNHOLD;
  /* Hver side sier hvem den er med data-side i body, for eksempel "html/lenker". Den første delen er
     temaet. */
  const side = document.body.dataset.side || "";
  const temaId = side.split("/")[0];
  const tema = D.temaer.find((t) => t.id === temaId);
  /* Hvilket punkt i toppmenyen siden hører til. Oversiktssider og lekeplassen har ikke noe tema, så de må
     behandles for seg. */
  const fagId = tema?.fag || (temaId === "oversikt" ? side.split("/")[1] : side === "lekeplass" ? "programmering" : "");
  /* Finner alle temaene i et fag. Programmering har flere, de andre har ett. */
  const temaerI = (fag) => D.temaer.filter((t) => t.fag === fag);
  /* Det editor.js trenger fra denne fila, samles i window.GREVE. */
  const G = (window.GREVE = { ROT, side });

  /* ---- små hjelpere ---- */
  /* Lager et HTML-element på én linje: lag("a", { href: "side.html" }, "Tekst"). onclick og lignende blir
     hendelser, og html setter inn ferdig HTML. */
  const lag = (tagg, egenskaper = {}, ...barn) => {
    const el = document.createElement(tagg);
    for (const [k, v] of Object.entries(egenskaper)) {
      if (k === "html") el.innerHTML = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) el.setAttribute(k, v === true ? "" : v);
    }
    /* null hoppes over, så man kan skrive «betingelse ? element : null». */
    el.append(...barn.filter((b) => b != null));
    return el;
  };
  /* Leser og skriver i localStorage. try og catch gjør at siden virker også når nettleseren har slått av
     lagring. */
  const lager = {
    hent(n, ellers) { try { return JSON.parse(localStorage.getItem("greve:" + n)) ?? ellers; } catch { return ellers; } },
    sett(n, v) { try { localStorage.setItem("greve:" + n, JSON.stringify(v)); } catch {} },
  };
  Object.assign(G, { lag, lager });
  /* Klassen js forteller stil.css at JavaScript virker. Da skjules rådata som skriptet tegner på nytt. */
  document.documentElement.classList.add("js");

  /* ---- fremdrift (lagres bare i elevens egen nettleser) ---- */
  /* Ett objekt med en oppføring per side: { av: antall øvelser, lost: ["s0", "o1"] }. */
  const fremdrift = lager.hent("fremdrift", {});
  /* Hvor stor del av en side som er løst, fra 0 til 1. Sider uten øvelser regnes som ferdige når de er
     åpnet. */
  const andel = (id) => { const f = fremdrift[id]; return !f ? 0 : f.av ? Math.min(1, f.lost.length / f.av) : 1; };
  /* Gjennomsnittet for alle sidene i et tema. */
  const temaAndel = (t) => t.sider.reduce((s, p) => s + andel(t.id + "/" + p.fil), 0) / t.sider.length;
  G.erLost = (id) => !!fremdrift[side]?.lost.includes(id);
  /* Kalles når en øvelse er løst: viser merket «Løst», lagrer, og setter hake i menyen når hele siden er
     ferdig. */
  G.lost = (id, el) => {
    merkLost(el);
    if (G.erLost(id)) return;
    fremdrift[side].lost.push(id);
    lager.sett("fremdrift", fremdrift);
    if (andel(side) === 1) document.querySelector(".sidemeny [aria-current=page]")?.append(lag("span", { class: "ferdig" }, "✓"));
  };
  /* Setter merket «Løst» etter overskriften, men bare én gang. */
  const merkLost = (G.merkLost = (el) => {
    const h = el.querySelector("h3");
    if (h && !h.querySelector(".lost-merke")) h.append(lag("span", { class: "lost-merke" }, "Løst"));
  });

  /* ---- våpenskjold og krone ---- */
  /* Omrisset av skjoldet, tegnet som en SVG-sti i et felt på 100 x 118. */
  const form = "M4 4h92v58c0 28-22 44-46 52C26 106 4 90 4 62z";
  /* Mønsteret i hvert skjold: først bunnfargen, så figurene oppå. Nytt tema? Legg til felt.dinId =
     ["#farge", '<path .../>']. */
  const felt = {
    html: ["#c4213a", '<path d="M42 32 20 53l22 21M58 32l22 21-22 21" fill="none" stroke="#fff" stroke-width="11"/>'],
    css: ["#1f5fbf", '<path d="M50 0h50v53H50zM0 53h50v65H0z" fill="#fff"/><path d="M62 16h22v22H62z" fill="#1f5fbf"/><path d="M18 66h20v20H18z" fill="#1f5fbf"/>'],
    javascript: ["#f2b705", '<path d="M0 62 50 24l50 38M0 94l50-38 50 38" fill="none" stroke="#15233b" stroke-width="13"/>'],
    sql: ["#6b3fa0", '<path d="M0 24h100M0 52h100M0 80h100" stroke="#fff" stroke-width="13"/>'],
    python: ["#1f7a4d", '<path d="M-6 38c18-22 32-22 50 0s36 22 62-6M-6 74c18-22 32-22 50 0s36 22 62-6" fill="none" stroke="#f2b705" stroke-width="13"/>'],
    prosjekt: ["#33415c", '<path d="M25 0v78M50 0v52M75 0v30" stroke="#fff" stroke-width="14"/><path d="M50 62v16M75 40v16" stroke="#f2b705" stroke-width="14"/>'],
  };
  Object.assign(felt, {
    teknologi: ["#0f7c86", '<path d="M22 26 78 82M78 26 22 82" stroke="#fff" stroke-width="7"/><g fill="#f2b705"><circle cx="22" cy="26" r="11"/><circle cx="78" cy="26" r="11"/><circle cx="24" cy="80" r="11"/><circle cx="76" cy="80" r="11"/></g><circle cx="50" cy="54" r="15" fill="#fff"/>'],
  });
  felt.drift = ["#a63d12", '<path d="M18 22h64v18H18zM18 48h64v18H18zM18 74h64v18H18z" fill="#fff"/><g fill="#a63d12"><circle cx="28" cy="31" r="4"/><circle cx="28" cy="57" r="4"/><circle cx="28" cy="83" r="4"/></g><path d="M42 31h30M42 57h30M42 83h30" stroke="#f2b705" stroke-width="5"/>'];
  felt.programmering = ["#c4213a", '<path d="M50 0h50v55H50z" fill="#1f5fbf"/><path d="M0 55h50v63H0z" fill="#1f7a4d"/><path d="M50 55h50v63H50z" fill="#f2b705"/><path d="M24 17 12 29l12 12M31 17l12 12-12 12" fill="none" stroke="#fff" stroke-width="6"/><path d="M61 17h13v13H61zM75 31h13v13H75z" fill="#fff"/><path d="M4 74c9-10 16-10 24 0s14 8 22 0" fill="none" stroke="#f2b705" stroke-width="7"/><path d="M50 86l20-16 24 16" fill="none" stroke="#15233b" stroke-width="7"/>'];
  felt.bruker = ["#2456a6", '<path d="M16 26h50v34H40L28 72V60H16z" fill="#fff"/><path d="M84 52H52v26h12v11l11-11h9z" fill="#f2b705"/><path d="M26 38h30M26 48h20" stroke="#2456a6" stroke-width="4"/>'];
  felt.produksjon = ["#b3256a", '<path d="M0 0h100v24H0zM0 86h100v32H0z" fill="#15233b"/><g fill="#fff"><path d="M8 8h11v9H8zM27 8h11v9H27zM46 8h11v9H46zM65 8h11v9H65zM84 8h11v9H84zM27 92h11v9H27zM46 92h11v9H46zM65 92h11v9H65z"/><path d="M38 36v38l34-19z"/></g>'];
  /* Hvert skjold trenger en egen id på masken sin, så vi teller. */
  let nr = 0;
  /* Setter sammen skjoldet. Temaer uten eget mønster får et enkelt kors på grå bunn. */
  const skjold = (G.skjold = (id) => {
    const [f, m] = felt[id] || ["#51607a", '<path d="M50 0v118M0 50h100" stroke="#fff" stroke-width="16"/>'];
    const k = "skj" + nr++;
    return `<svg viewBox="0 0 100 118" aria-hidden="true"><clipPath id="${k}"><path d="${form}"/></clipPath><g clip-path="url(#${k})"><path d="M0 0h100v118H0z" fill="${f}"/>${m}</g><path d="${form}" fill="none" stroke="#15233b" stroke-width="4"/></svg>`;
  });
  /* Tegner grevekronen med ni perler. De fylte viser hvor mye eleven har løst, og de stiplede er igjen. */
  const krone = (perler) => {
    let ut = "", topper = "M14 72";
    for (let i = 0; i < 9; i++) {
      /* Perlene står i en svak bue: den midterste høyest. */
      const x = 14 + i * 21.5, y = 26 + Math.abs(i - 4) * 1.6;
      topper += ` L${x} ${y + 8}` + (i < 8 ? ` L${x + 10.75} 54` : "");
      ut += `<circle cx="${x}" cy="${y}" r="7" fill="${i < perler ? "#a9cdf5" : "none"}" stroke="var(--blekk)" stroke-width="2.5" ${i < perler ? "" : 'stroke-dasharray="3 3"'}/>`;
    }
    return `<svg viewBox="0 0 200 100" role="img" aria-label="Krone med ${perler} av 9 perler"><path d="${topper} L186 72z" fill="#f2b705" stroke="#15233b" stroke-width="2.5" stroke-linejoin="round"/><rect x="12" y="72" width="176" height="17" rx="3" fill="#f2b705" stroke="#15233b" stroke-width="2.5"/>${ut}</svg>`;
  };

  /* ---- toppen ---- */
  /* Adressen til en side, for eksempel html/lenker.html. */
  const lenke = (t, p) => `${ROT}${t.id}/${p.fil}.html`;
  const ikon = {
    meny: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    modus: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg>',
  };
  const oversikt = (f) => `${ROT}${f.id}/index.html`;
  /* Lenkene til fagene. Brukes både øverst på PC og i menyen på mobil. kort er et kortere navn til
     toppmenyen. */
  const faner = (klasse) => lag("nav", { class: klasse, "aria-label": "Fag" },
    ...D.fag.map((f) => lag("a", { href: oversikt(f), "data-tema": f.id, "aria-current": f.id === fagId && (temaId === "oversikt" ? "page" : "true"), title: f.kort && f.navn }, f.kort || f.navn)));
  /* Språkvelgeren i Programmering */
  const sprakvelger = () => lag("nav", { class: "sprakvelger", "aria-label": "Programmering" },
    ...temaerI("programmering").map((t) => lag("a", { href: lenke(t, t.sider[0]), "data-tema": t.id, "aria-current": t === tema && "true" }, t.navn)),
    lag("a", { href: ROT + "lekeplass.html", "aria-current": side === "lekeplass" && "page" }, "Lekeplass"));

  const modus = () => document.documentElement.dataset.modus;
  /* Søket leter i titler og stikkord fra innhold.js, ikke i selve teksten på sidene. */
  const treff = lag("ul", { hidden: true });
  const felt_sok = lag("input", { type: "search", placeholder: "Søk", "aria-label": "Søk i sidene", oninput: sok, onfocus: sok });
  function sok() {
    /* Del det eleven skriver, i ord. Alle ordene må finnes for at siden skal vises. */
    const ord = felt_sok.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    treff.hidden = !ord.length;
    if (!ord.length) return;
    const funn = [];
    for (const t of D.temaer) for (const p of t.sider) {
      const tittel = (p.tittel + " " + t.navn).toLowerCase(), alt = tittel + " " + (p.stikkord || "");
      if (ord.every((o) => alt.includes(o))) funn.push([ord.filter((o) => tittel.includes(o)).length, t, p]);
    }
    /* Sidene utenfor fagene, som begrepstreneren. De har adressen sin rett i fil. */
    for (const p of D.andre) {
      const tittel = p.tittel.toLowerCase(), alt = tittel + " " + (p.stikkord || "");
      if (ord.every((o) => alt.includes(o))) funn.push([ord.filter((o) => tittel.includes(o)).length, null, p]);
    }
    /* Treff i tittelen kommer før treff i stikkordene. */
    funn.sort((a, b) => b[0] - a[0]);
    treff.replaceChildren(...(funn.length
      ? funn.slice(0, 8).map(([, t, p]) => lag("li", {}, lag("a", { href: t ? lenke(t, p) : ROT + p.fil, "data-tema": t?.id }, p.tittel, lag("small", {}, t ? t.navn : "Alle fag"))))
      : [lag("li", { class: "tomt" }, "Ingen treff. Prøv et kortere ord, for eksempel «lenke» eller «if».")]));
  }
  /* Et klikk utenfor lukker trefflista. Escape lukker den også, og Enter åpner det første treffet. */
  const sokeboks = lag("div", { class: "sok" }, felt_sok, treff);
  document.addEventListener("click", (e) => { if (!sokeboks.contains(e.target)) treff.hidden = true; });
  sokeboks.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { treff.hidden = true; felt_sok.focus(); }
    if (e.key === "Enter" && e.target === felt_sok) treff.querySelector("a")?.click();
  });

  /* Toppen legges inn foran innholdet på alle sider, så den bare trenger å stå her. */
  const main = document.querySelector("main");
  main.id = "hovedinnhold";
  const menyknapp = lag("button", { class: "knapp-ikon menyknapp", "aria-expanded": "false", html: ikon.meny + "<span>Meny</span>", "aria-label": "Meny", onclick() {
    this.setAttribute("aria-expanded", document.body.classList.toggle("meny-apen"));
  } });
  document.body.prepend(
    lag("a", { class: "hopp", href: "#hovedinnhold" }, "Hopp til innholdet"),
    lag("header", { class: "topp" }, menyknapp,
      lag("a", { class: "merke", href: ROT + "index.html" }, lag("img", { src: ROT + "assets/ikon.svg", alt: "" }), D.navn),
      faner("faner"), sokeboks,
      lag("button", { class: "knapp-ikon", "aria-label": "Bytt mellom lyst og mørkt utseende", title: "Lyst / mørkt", html: ikon.modus, onclick() {
        /* Bytt modus, og husk valget til neste gang. */
        const ny = modus() === "mork" ? "lys" : "mork";
        document.documentElement.dataset.modus = ny; lager.sett("modus", ny);
      } })));

  /* ---- ramme rundt siden ---- */
  /* Fargene på siden velges i stil.css ut fra data-tema. */
  if (tema || fagId) document.body.dataset.tema = tema?.id || fagId;
  /* Forsiden og oversiktssidene bruker hele bredden. De andre får meny til venstre. */
  const erForside = side === "forside", bred = erForside || temaId === "oversikt";
  const sidemeny = lag("aside", { class: "sidemeny" }, faner("alle-temaer"), fagId === "programmering" ? sprakvelger() : null);
  /* Én linje i sidemenyen, med hake når alle øvelsene er løst. */
  const sidelenke = (t, p) => {
    const id = t.id + "/" + p.fil;
    return lag("li", {}, lag("a", { href: lenke(t, p), "aria-current": id === side && "page" }, p.tittel,
      p.kjerne ? lag("span", { class: "nivaa kjerne" }, "Kjerne") : p.nivaa ? lag("span", { class: "nivaa" }, p.nivaa) : null,
      andel(id) === 1 ? lag("span", { class: "ferdig", title: "Alle øvelser løst" }, "✓") : null));
  };
  /* Deler sidene i grupper etter «del» i innhold.js */
  const grupper = (t) => {
    const ut = [];
    for (const p of t.sider) { if (p.del || !ut.length) ut.push({ navn: p.del, sider: [] }); ut.at(-1).sider.push(p); }
    return ut;
  };
  if (tema) {
    /* Har temaet flere grupper, blir hver gruppe en liste som kan åpnes og lukkes. Gruppa du er i, står
       åpen. */
    const f = D.fag.find((x) => x.id === tema.fag), g = grupper(tema);
    sidemeny.append(lag("p", { class: "hode", html: skjold(tema.id) }, tema.id === f.id ? lag("a", { href: oversikt(f) }, tema.navn) : tema.navn));
    if (g.length === 1) sidemeny.append(lag("ol", {}, ...tema.sider.map((p) => sidelenke(tema, p))));
    else sidemeny.append(...g.map((x) => lag("details", { open: x.sider.some((p) => tema.id + "/" + p.fil === side) }, lag("summary", {}, x.navn), lag("ol", {}, ...x.sider.map((p) => sidelenke(tema, p))))));
  } else if (!bred && !fagId) sidemeny.append(lag("ol", {}, ...D.andre.map((s) => lag("li", {}, lag("a", { href: ROT + s.fil, "aria-current": s.fil === side + ".html" && "page" }, s.tittel)))));

  /* På brede sider vises sidemenyen bare på mobil. */
  if (bred) { sidemeny.classList.add("bare-mobil"); main.after(sidemeny); }
  else {
    const ramme = lag("div", { class: "ramme" });
    main.before(ramme);
    main.classList.add("fag");
    /* Hver overskrift får en id laget av teksten, så lista «På denne siden» kan lenke til den. */
    const h2 = [...main.querySelectorAll("h2")];
    h2.forEach((h) => (h.id ||= h.textContent.toLowerCase().replace(/[^a-zæøå0-9]+/g, "-")));
    ramme.append(sidemeny, main, h2.length > 1 ? lag("nav", { class: "innhold", "aria-label": "På denne siden" }, lag("p", {}, "På denne siden"),
      lag("ul", {}, ...h2.map((h) => lag("li", {}, lag("a", { href: "#" + h.id }, h.textContent))))) : "");
    /* Tabeller med data-filter får et søkefelt over seg, som skjuler radene uten treff. */
    main.querySelectorAll("table[data-filter]").forEach((t) => {
      const rader = [...t.tBodies[0].rows], svar = lag("span", { "aria-live": "polite" });
      const felt = lag("input", { type: "search", placeholder: "For eksempel Premiere" });
      felt.addEventListener("input", () => {
        const ord = felt.value.toLowerCase().split(/\s+/).filter(Boolean);
        rader.forEach((r) => { const tekst = r.textContent.toLowerCase(); r.hidden = !ord.every((o) => tekst.includes(o)); });
        svar.textContent = ord.length ? rader.filter((r) => !r.hidden).length + " treff" : "";
      });
      t.before(lag("p", { class: "filter" }, lag("label", {}, "Filtrer ", felt), svar));
    });
    /* Brede tabeller får sin egen rullefelt, så ikke hele siden blir for bred på mobil. */
    main.querySelectorAll("table").forEach((t) => { const r = lag("div", { class: "rulle" }); t.before(r); r.append(t); });
  }

  /* I lange menyer: sørg for at siden du er på, er synlig */
  const her = sidemeny.querySelector("[aria-current=page]");
  if (her && sidemeny.scrollHeight > sidemeny.clientHeight) sidemeny.scrollTop = her.offsetTop - sidemeny.clientHeight / 2;

  /* ---- forrige / neste ---- */
  if (tema) {
    /* Finn siden før og etter i samme tema. På siste side peker «neste» til neste tema i samme fag. */
    const i = tema.sider.findIndex((p) => tema.id + "/" + p.fil === side);
    const f = tema.sider[i - 1], n = tema.sider[i + 1], nt = [D.temaer[D.temaer.indexOf(tema) + 1]].find((t) => t?.fag === tema.fag);
    main.append(lag("nav", { class: "blaing", "aria-label": "Forrige og neste side" },
      f ? lag("a", { href: lenke(tema, f) }, lag("small", {}, "Forrige"), f.tittel) : null,
      n ? lag("a", { class: "neste", href: lenke(tema, n) }, lag("small", {}, "Neste"), n.tittel)
        : nt ? lag("a", { class: "neste", href: lenke(nt, nt.sider[0]) }, lag("small", {}, "Neste tema"), nt.sider[0].tittel) : null));
  }

  /* ---- spørsmål med svaralternativer ---- */
  main.querySelectorAll(".sporsmal").forEach((sp, i) => {
    const id = "s" + i;
    /* Les svarene fra lista i HTML-en. Det riktige er merket med data-rett. */
    const svar = [...sp.querySelectorAll(":scope > ul > li")];
    const forklaring = sp.querySelector(".forklaring")?.innerHTML || "";
    sp.prepend(lag("h3", {}, "Spørsmål"));
    const melding = lag("p", { class: "tilbakemelding", "aria-live": "polite" });
    const knapper = svar.map((li) => ({ rett: li.hasAttribute("data-rett"), el: lag("button", { type: "button", html: li.innerHTML }) }));
    /* Stokk svarene, så det riktige ikke alltid står først. */
    for (let a = knapper.length - 1; a > 0; a--) { const b = Math.floor(Math.random() * (a + 1)); [knapper[a], knapper[b]] = [knapper[b], knapper[a]]; }
    const vis = () => knapper.forEach((k) => { k.el.disabled = true; if (k.rett) k.el.classList.add("rett"); });
    /* Riktig svar viser forklaringen og låser spørsmålet. Feil svar kan prøves igjen. */
    knapper.forEach((k) => k.el.addEventListener("click", () => {
      if (k.rett) { vis(); melding.innerHTML = "<strong>Riktig.</strong> " + forklaring; G.lost(id, sp); }
      else { k.el.classList.add("gal"); k.el.disabled = true; melding.innerHTML = "<strong>Ikke helt.</strong> Prøv et annet svar."; }
    }));
    sp.append(lag("div", { class: "svar" }, ...knapper.map((k) => k.el)), melding);
  });

  /* ---- koble begrep og forklaring ---- */
  main.querySelectorAll("dl.koble").forEach((dl, i) => {
    const id = "k" + i, boks = lag("div", { class: "oppgavekoble" }, lag("h3", {}, "Koble sammen"), lag("p", {}, "Velg riktig forklaring til hvert begrep."));
    /* Les parene: begrepet står i dt, og forklaringen i dd rett etter. */
    const par = [...dl.querySelectorAll("dt")].map((dt) => [dt.innerHTML, dt.nextElementSibling.textContent]);
    const valg = par.map((p) => p[1]).sort(() => Math.random() - 0.5);
    /* Lag én rad med nedtrekksliste for hvert begrep. Alle får de samme valgene, i tilfeldig rekkefølge. */
    const rader = par.map(([ord, svar]) => {
      const s = lag("select", { onchange() { rad.className = "rad"; } }, lag("option", { value: "" }, "Velg …"), ...valg.map((v) => lag("option", {}, v)));
      const rad = lag("label", { class: "rad" }, lag("span", { html: ord }), s);
      return { rad, ok: () => s.value === svar };
    });
    const melding = lag("p", { class: "tilbakemelding", "aria-live": "polite" });
    boks.append(...rader.map((r) => r.rad), lag("button", { type: "button", class: "liten hoved", onclick() {
      const riktige = rader.filter((r) => { r.rad.className = "rad " + (r.ok() ? "rett" : "gal"); return r.ok(); }).length;
      melding.innerHTML = riktige === rader.length ? "<strong>Riktig.</strong> Alle er koblet sammen." : `<strong>${riktige} av ${rader.length} er riktige.</strong> Prøv igjen med de røde.`;
      if (riktige === rader.length) G.lost(id, boks);
    } }, "Sjekk svaret"), melding);
    dl.replaceWith(boks);
    boks.dataset.id = id;
  });

  /* ---- samtaleøvelser: eleven velger svar, og ser hva som skjer ---- */
  main.querySelectorAll(".samtale").forEach((el, i) => {
    const id = "t" + i, scener = {}; let sc = null, forste = null;
    /* Les samtalen linje for linje. «# navn» starter en scene, «+>» og «->» er svar, og resten er det
       personen sier. */
    for (const rad of el.querySelector("script").textContent.split("\n")) {
      const l = rad.trim(), h = l.match(/^# (\S+)( ferdig)?$/), v = l.match(/^([+-])> (.+?) => (\S+) \| (.+)$/);
      if (h) { sc = scener[h[1]] = { tekst: [], valg: [], ferdig: !!h[2] }; forste ||= h[1]; }
      else if (v) sc.valg.push({ god: v[1] === "+", tekst: v[2], til: v[3], hvorfor: v[4] });
      else if (l && sc) sc.tekst.push(l);
    }
    const hvem = el.dataset.hvem, logg = lag("div", { class: "logg", "aria-live": "polite" }), svar = lag("div", { class: "svar" });
    /* Tøm samtalen, og begynn på nytt fra den første scenen. */
    const start = () => { logg.replaceChildren(); vis(forste, 0, 0); };
    /* Viser én scene. gode og alle teller hvor mange gode valg eleven har tatt. */
    const vis = (navn, gode, alle) => {
      const s = scener[navn];
      const slutt = !s.valg.length;
      logg.append(lag("p", { class: slutt ? "utfall" : "replikk" }, slutt ? null : lag("b", {}, hvem), s.tekst.join(" ")));
      /* En scene uten svar er en slutt. Er den merket med «ferdig», regnes øvelsen som løst. */
      if (slutt) {
        logg.append(lag("p", { class: "utfall" }, `Du valgte ${gode} av ${alle} ganger det beste svaret.`));
        svar.replaceChildren(lag("button", { type: "button", class: "igjen", onclick: start }, "Prøv igjen"));
        if (s.ferdig) G.lost(id, el);
        return;
      }
      const valg = [...s.valg]; for (let a = valg.length - 1; a > 0; a--) { const b = Math.floor(Math.random() * (a + 1)); [valg[a], valg[b]] = [valg[b], valg[a]]; }
      svar.replaceChildren(...valg.map((v) => lag("button", { type: "button", onclick() {
        logg.append(lag("p", { class: "meg" }, v.tekst), lag("p", { class: "hvorfor " + (v.god ? "ok" : "ikke") }, lag("b", {}, v.god ? "Godt valg. " : "Tenk over: "), v.hvorfor));
        vis(v.til, gode + v.god, alle + 1);
        /* Rull ned hvis de nye svarene havner utenfor skjermen. */
        const nederst = svar.getBoundingClientRect().bottom - innerHeight; if (nederst > 0) scrollBy({ top: nederst + 24, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      } }, v.tekst)));
    };
    el.replaceChildren(lag("h3", {}, "Øv: " + hvem), logg, svar);
    el.dataset.id = id; el.scener = scener; /* brukes av testene */
    start();
  });

  /* ---- avkryssingslister i labene (huskes i nettleseren) ---- */
  main.querySelectorAll("ul.avkryss").forEach((ul, i) => {
    /* Teksten på punktene lagres, ikke nummeret. Da stemmer kryssene også om lista endres senere. */
    const id = "a" + i, nokkel = "kryss:" + side + "#" + i, satt = lager.hent(nokkel, []);
    const boks = lag("div", { class: "krysseliste" }, lag("h3", {}, "Sjekkliste"));
    ul.before(boks); boks.append(ul); boks.dataset.id = id;
    [...ul.children].forEach((li) => {
      const tekst = li.textContent, b = lag("input", { type: "checkbox", onchange() {
        const n = [...ul.querySelectorAll("input:checked")].map((x) => x.parentElement.textContent);
        lager.sett(nokkel, n);
        if (n.length === ul.children.length) G.lost(id, boks);
      } });
      b.checked = satt.includes(tekst);
      li.replaceChildren(lag("label", {}, b, lag("span", {}, tekst)));
      b.parentElement.normalize();
    });
  });

  /* ---- registrer siden i fremdriften ---- */
  if (tema) {
    /* Tell øvelsene på siden, og merk dem eleven har løst før. */
    const av = main.querySelectorAll(".sporsmal, .oppgave, .oppgavekoble, .krysseliste, .samtale").length;
    const gammel = fremdrift[side]?.lost || [];
    fremdrift[side] = { av, lost: gammel };
    lager.sett("fremdrift", fremdrift);
    main.querySelectorAll(".sporsmal").forEach((sp, i) => G.erLost("s" + i) && merkLost(sp));
    main.querySelectorAll(".oppgavekoble, .krysseliste, .samtale").forEach((k) => G.erLost(k.dataset.id) && merkLost(k));
  }

  /* ---- forsiden ---- */
  /* Gjennomsnittet for alle sidene i et fag. Vises som prosent på forsiden. */
  const fagAndel = (f) => { const t = temaerI(f.id).flatMap((x) => x.sider.map((p) => andel(x.id + "/" + p.fil))); return t.reduce((a, b) => a + b, 0) / t.length; };
  const status = (a) => a > 0 ? lag("span", { class: "status" }, a === 1 ? "Alt er løst" : Math.max(1, Math.round(a * 100)) + " % løst") : null;
  /* Lista på forsiden: ett skjold per fag, med lenker til gruppene eller språkene. */
  const fagliste = document.getElementById("fagliste");
  if (fagliste) fagliste.append(...D.fag.map((f) => {
    const temaer = temaerI(f.id);
    const lenker = temaer.length > 1 ? temaer.map((t) => [t.navn, lenke(t, t.sider[0])]) : grupper(temaer[0]).map((g) => [g.navn, lenke(temaer[0], g.sider[0])]);
    return lag("li", { "data-tema": f.id }, lag("a", { class: "vapen", href: oversikt(f), html: skjold(f.id), tabindex: "-1", "aria-hidden": "true" }),
      lag("div", {}, lag("h2", {}, lag("a", { href: oversikt(f) }, f.navn)), lag("p", {}, f.om), status(fagAndel(f)),
        lag("ul", {}, ...lenker.map(([n, h]) => lag("li", {}, lag("a", { href: h }, n))))));
  }));
  /* oversiktssidene for hvert fag */
  const ov = document.getElementById("oversikt");
  if (ov) {
    const temaer = temaerI(fagId);
    /* Fag med flere temaer (Programmering) viser ett skjold per tema. De andre viser alle sidene, gruppe
       for gruppe. */
    if (temaer.length > 1) ov.append(lag("ul", { class: "skjoldrekke" }, ...temaer.map((t) => lag("li", { "data-tema": t.id },
      lag("a", { href: lenke(t, t.sider[0]), html: skjold(t.id) }, lag("strong", {}, t.navn), lag("span", {}, t.om), status(temaAndel(t)))))));
    /* Oppdrag med «kjerne» i innhold.js samles øverst, i den rekkefølgen tallene sier. */
    const kjerne = temaer.length > 1 ? [] : temaer[0].sider.filter((p) => p.kjerne).sort((a, b) => a.kjerne - b.kjerne);
    if (kjerne.length) ov.append(lag("section", { class: "kjerneboks" }, lag("h2", {}, "Kjerneoppdrag"),
      lag("p", {}, "Disse gjør alle, i denne rekkefølgen. De andre oppdragene velger du sammen med læreren."),
      lag("ol", {}, ...kjerne.map((p) => lag("li", {}, lag("a", { href: lenke(temaer[0], p) }, p.tittel))))));
    if (temaer.length === 1) ov.append(lag("div", { class: "delrekke" }, ...grupper(temaer[0]).map((g) => lag("section", {}, lag("h2", {}, g.navn), lag("ol", {}, ...g.sider.map((p) => sidelenke(temaer[0], p)))))));
    const v = document.getElementById("vapen"); if (v) v.innerHTML = skjold(fagId);
  }
  if (erForside) {
    /* Kronen fylles etter hvor mye som er løst totalt. Har du begynt, får du alltid minst én perle. */
    const total = D.fag.reduce((s, f) => s + fagAndel(f), 0) / D.fag.length;
    document.getElementById("krone").innerHTML = krone(total > 0 ? Math.max(1, Math.floor(total * 9 + 1e-9)) : 0);
  }

  /* ---- bunnen ---- */
  document.body.append(lag("footer", { class: "bunn" }, lag("div", {},
    lag("span", {}, D.navn), ...D.andre.map((s) => lag("a", { href: ROT + s.fil }, s.tittel)),
    lag("button", { type: "button", onclick() {
      /* Sletter bare det dette nettstedet har lagret, og lar valget av lyst eller mørkt stå. */
      if (!confirm("Vil du slette fremdriften og koden du har lagret i denne nettleseren?")) return;
      Object.keys(localStorage).filter((k) => k.startsWith("greve:") && k !== "greve:modus").forEach((k) => localStorage.removeItem(k));
      location.reload();
    } }, "Nullstill fremdriften min"))));
})();
