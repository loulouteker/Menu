/* Menu de la semaine — application principale */
(() => {
  "use strict";

  const JOURS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];
  const REPAS = [
    ["pdj", "Petit-déjeuner"], ["dej", "Déjeuner"], ["din", "Dîner"], ["snk", "Snacks / Goûters"],
  ];
  const REPAS_ICO = { pdj: "sun", dej: "bowl", din: "moon", snk: "apple", aut: "note" };
  const NB_SEMAINES = 5;
  // « Autre » n'existe plus dans le fichier Excel : on ne l'affiche que s'il contient encore quelque chose
  const repasJour = (w, d) => ((data.planning[w] || {})[d] || {}).aut?.length ? [...REPAS, ["aut", "Autre"]] : REPAS;
  const repasSemaine = (w) => JOURS.some((_, d) => ((data.planning[w] || {})[d] || {}).aut?.length) ? [...REPAS, ["aut", "Autre"]] : REPAS;
  const LS_DATA = "menu.data";
  const LS_UI = "menu.ui";
  const AUJOURDHUI = (new Date().getDay() + 6) % 7;
  const wide = matchMedia("(min-width: 900px)");   // barre d'onglets en haut, boutons texte
  const grille = matchMedia("(min-width: 1180px)"); // planning en grille 7 jours

  // ───────────────────────── icônes (SVG en ligne)
  const I = {
    cal: '<rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>',
    book: '<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v16H5.5A1.5 1.5 0 0 0 4 20.5z"/><path d="M4 20.5A1.5 1.5 0 0 0 5.5 22H20M8 7h8"/>',
    cart: '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3h3l2.4 12.2a1.5 1.5 0 0 0 1.5 1.3h8.3a1.5 1.5 0 0 0 1.5-1.2L21 7H6.3"/>',
    wallet: '<rect x="3" y="6" width="18" height="14" rx="2.5"/><path d="M16 13.5h2M3 10h18"/><path d="M6 6l9-3 1.5 3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
    left: '<path d="M14.5 5.5L8 12l6.5 6.5"/>',
    right: '<path d="M9.5 5.5L16 12l-6.5 6.5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',
    leaf: '<path d="M5 19C5 11 10 5 20 5c0 10-6 15-14 15"/><path d="M5 19l7-7"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>',
    print: '<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
    undo: '<path d="M4 9h11a5 5 0 0 1 0 10H8"/><path d="M8 5L4 9l4 4"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    note: '<path d="M5 4h14v11l-5 5H5z"/><path d="M14 20v-5h5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
    bowl: '<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M8 7.5c0-1.5 1-2 1-3.5M12 7.5c0-1.5 1-2 1-3.5M16 7.5c0-1.5 1-2 1-3.5"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
    apple: '<path d="M12 7.5c-2-1.5-7-1.5-7 4.5 0 4 3 8.5 5 8.5 1 0 1.3-.5 2-.5s1 .5 2 .5c2 0 5-4.5 5-8.5 0-6-5-6-7-4.5z"/><path d="M12 7.5c0-2 1-3.5 3-4"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
    cloud: '<path d="M7 18a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.5 1.5A4 4 0 0 1 17.5 18z"/>',
    chevdown: '<path d="M6 9.5l6 6 6-6"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
    utensils: '<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10M17 21V3c-2 1-3.5 3.5-3.5 7v3H17"/>',
    cake: '<path d="M4 20h16v-7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2z"/><path d="M4 15.5c1.5 1 3 1 4 0s2.5-1 4 0 2.5 1 4 0 2.5-1 4 0M12 11V7.5M12 4.5v.01"/>',
    carrot: '<path d="M14.5 9.5 4 20c4 0 9-2 11.5-6.5a3 3 0 0 0-1-4z"/><path d="M15 9c1-2.5 3-4 5-4M15 9c0-2.5.5-4.5 2-6M8 13l2 2M10.5 10.5l1.5 1.5"/>',
    cal_add: '<rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4M12 12.5v5M9.5 15h5"/>',
  };
  const ico = (n, s = 20) => `<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n] || ""}</svg>`;
  document.querySelectorAll("[data-ico]").forEach((el) => (el.innerHTML = ico(el.dataset.ico, el.dataset.ico === "plus" ? 26 : el.dataset.ico === "cloud" ? 19 : 23)));

  // ───────────────────────── utilitaires
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const num = (n, d = 2) => (Math.round((+n || 0) * 10 ** d) / 10 ** d).toLocaleString("fr-FR", { maximumFractionDigits: d });
  const euro = (n) => (+n || 0).toLocaleString("fr-FR", { style: "currency", currency: "EUR" });
  const uid = () => Math.random().toString(36).slice(2, 10);
  const norm = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const rnorm = (s) => norm(s).replace(/œ/g, "oe").replace(/’/g, "'");
  const lsGet = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

  const CATS = { "Petit-déjeuner": "pdj", "Plats principaux": "plat", "Accompagnements": "acc", "Soupes et salades": "soupe", "Snacks et goûters": "snack", "Desserts": "dessert" };
  // Libellés courts, comme le choix du repas (Petit-déj / Déjeuner / Dîner / Snack)
  const CAT_COURT = { "Petit-déjeuner": "Petit-déj", "Plats principaux": "Plats", "Accompagnements": "Accomp.", "Soupes et salades": "Soupes", "Snacks et goûters": "Snacks", "Desserts": "Desserts" };
  const catCls = (c) => "cat-" + (CATS[c] || "x");

  // Quantités lisibles : ½, ¼, ¾ pour les pièces ; arrondi pour les grammes
  const FRAC = { 0.25: "¼", 0.5: "½", 0.75: "¾", 0.33: "⅓", 0.67: "⅔" };
  function qty(q, u) {
    q = +q || 0; u = u || "";
    if (/^(g|cl|ml)$/i.test(u)) return `${num(q >= 100 ? Math.round(q / 5) * 5 : Math.round(q), 0)} ${u}`;
    if (/^l$/i.test(u)) return `${num(q, 2)} L`;
    const ent = Math.floor(q), dec = Math.round((q - ent) * 100) / 100;
    const f = FRAC[dec];
    const txt = f ? (ent ? ent + f : f) : num(q, 1);
    if (/^pi[eè]ce/i.test(u)) return `×${txt}`;
    return `${txt} ${u}`.trim();
  }

  // Rayons du supermarché, déduits du nom du produit
  const RAYONS = [
    ["Viandes & poissons", /poulet|boeuf|canard|dinde|steak|viande|^os de|^crevettes?$|langoustine|saint-jacques|maquereau|merlan|^poisson|sardine|saumon|anchois|magret/],
    ["Boissons", /^eau$|^jus |^the |^vin |boisson|glacon|lait d'epeautre|verveine|camomille/],
    ["Crèmerie & frais", /oeuf|comte|feta|fromage|halloumi|mozzarella|yaourt|tofu|choucroute|pistou|edamame/],
    ["Épices & assaisonnements", /piment|cannelle|cumin|curcuma|girofle|muscade|paprika|safran|vanille|poivre$|^poivre|^sel|en poudre|menthe sechee|laurier|maca|poudre a lever|nam pla|tabasco/],
    ["Épicerie", /seche|secs|confite|pelees|cuits?$|cuite|concentre|coco rapee|creme de coco|lait de coco|farine|flocons|graines|puree de|riz|pates|^pate de|boulgour|lentille|haricots (blancs|rouges)|pois chiches|chocolat|cacao|huile|bouillon|^fond|fumet|olives|tapenade|tortillas|pain|sauce|vinaigre|moutarde|miel|sirop|soupe/],
    ["Fruits & légumes", /abricot|^ail|ananas|aneth|aubergine|avocat|banane|basilic|betterave|brocoli|carotte|champignon|chou|ciboulette|citron|concombre|coriandre|courgette|cepes|celeri|echalote|epinard|fenouil|figue|fraise|framboise|fruits|grenade|haricots verts|herbes|mandarine|mangue|menthe|myrtille|mure|navet|oignon|orange|panais|patate|persil|peche|poire|poireau|poivron|pomme|potiron|radis|shiitake|thym|tomate|gingembre|courge|salade|origan/],
  ];
  const ORDRE_RAYONS = ["Fruits & légumes", "Viandes & poissons", "Crèmerie & frais", "Épicerie", "Épices & assaisonnements", "Boissons", "Divers"];
  const rayon = (p) => { const n = rnorm(p); const r = RAYONS.find(([, re]) => re.test(n)); return r ? r[0] : "Divers"; };

  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2600);
  }

  // ───────────────────────── état
  let data = null;          // données de l'utilisateur
  let meta = lsGet("menu.meta") || { etag: null, dirty: false };
  const ui = Object.assign({ view: "planning", semaine: 1, q: "", cat: "", anti: false }, lsGet(LS_UI) || {});
  ui.jour = AUJOURDHUI;
  const saveUi = () => { const { jour, pop, ...rest } = ui; lsSet(LS_UI, rest); };

  function emptyData(base) {
    return {
      version: 1,
      recettes: base.recettes || [],
      parametres: base.parametres || {},
      planning: base.planning || {},
      modele: base.modele || 1,
      notes: {},
      courses: {},
      majLe: new Date().toISOString(),
    };
  }

  // ───────────────────────── sauvegarde + synchronisation OneDrive
  let pushTimer = null;
  let saveTimer = null;
  const flushLocal = () => { if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; lsSet(LS_DATA, data); } };
  addEventListener("pagehide", flushLocal);
  document.addEventListener("visibilitychange", () => document.visibilityState === "hidden" && flushLocal());
  function persist() {
    data.majLe = new Date().toISOString();
    idxLen = -1; // les recettes ont pu changer
    clearTimeout(saveTimer); saveTimer = setTimeout(flushLocal, 300);
    meta.dirty = true; lsSet("menu.meta", meta);
    if (OneDrive.connected()) {
      setSync("busy", "Enregistrement…");
      clearTimeout(pushTimer); pushTimer = setTimeout(push, 1200);
    }
  }

  async function push() {
    try {
      const r = await OneDrive.save(data);
      meta = { etag: r.etag, dirty: false }; lsSet("menu.meta", meta);
      setSync("ok", "OneDrive ✓");
    } catch (e) { setSync("err", "Hors ligne"); console.error(e); }
  }

  async function pull({ silent } = {}) {
    if (!OneDrive.connected()) return;
    setSync("busy", "Synchronisation…");
    try {
      const remote = await OneDrive.load();
      if (!remote) { await push(); if (!silent) toast("Données envoyées sur OneDrive"); return; }
      if (meta.dirty && meta.etag !== remote.etag && meta.etag !== null) {
        const keepRemote = confirm(
          "Tes données ont été modifiées sur un autre appareil ET ici.\n\nOK = garder la version OneDrive\nAnnuler = garder la version de cet appareil"
        );
        if (!keepRemote) return push();
      } else if (meta.dirty && (meta.etag === remote.etag)) {
        return push();
      } else if (meta.dirty && meta.etag === null) {
        const useRemote = confirm(
          "Des données existent déjà sur ton OneDrive.\n\nOK = utiliser les données OneDrive\nAnnuler = les remplacer par celles de cet appareil"
        );
        if (!useRemote) return push();
      }
      data = remote.data;
      lsSet(LS_DATA, data);
      if (await migrate()) persist();
      meta = { etag: remote.etag, dirty: false }; lsSet("menu.meta", meta);
      setSync("ok", "OneDrive ✓");
      render();
    } catch (e) { setSync("err", e.message.includes("Session") ? "Reconnexion" : "Hors ligne"); console.error(e); }
  }

  function setSync(state, label) {
    $("#syncDot").className = "dot " + (state || "");
    $("#syncLabel").textContent = label;
  }

  // ───────────────────────── calculs
  let idx = new Map(), idxSrc = null, idxLen = -1;
  const recette = (id) => {
    if (idxSrc !== data.recettes || idxLen !== data.recettes.length) {
      idx = new Map(data.recettes.map((r) => [r.id, r])); idxSrc = data.recettes; idxLen = data.recettes.length;
    }
    return idx.get(id);
  };
  const coutRecette = (r, portions) => {
    const base = r.ingredients.reduce((s, i) => s + (+i.prix || 0), 0);
    return portions ? (base * portions) / (r.portions || 1) : base;
  };
  const aPrix = (r) => r.ingredients.some((i) => +i.prix > 0);
  const cell = (w, d, m) => (((data.planning[w] ||= {})[d] ||= {})[m] ||= []);
  const peek = (w, d, m) => (((data.planning[w] || {})[d] || {})[m]) || [];

  function itemsSemaine(w) {
    const out = [];
    const days = data.planning[w] || {};
    for (const d in days) for (const m in days[d]) for (const it of days[d][m]) if (it.r) out.push({ ...it, d: +d, m });
    return out;
  }
  const nbRepasSemaine = (w) => { let n = 0; const days = data.planning[w] || {}; for (const d in days) for (const m in days[d]) n += days[d][m].length; return n; };

  function listeCourses(w) {
    const map = new Map();
    for (const it of itemsSemaine(w)) {
      const r = recette(it.r); if (!r) continue;
      const f = (it.p || r.portions) / (r.portions || 1);
      for (const i of r.ingredients) {
        if (!i.produit) continue;
        const key = norm(i.produit) + "|" + norm(i.unite);
        const e = map.get(key) || { key, produit: i.produit, unite: i.unite, qte: 0, prix: 0, recettes: new Set() };
        e.qte += (+i.qte || 0) * f; e.prix += (+i.prix || 0) * f; e.recettes.add(r.nom);
        map.set(key, e);
      }
    }
    return [...map.values()].sort((a, b) => a.produit.localeCompare(b.produit, "fr"));
  }

  const budgetSemaine = (w) => itemsSemaine(w).reduce((s, it) => {
    const r = recette(it.r); return r ? s + coutRecette(r, it.p || r.portions) : s;
  }, 0);

  // ───────────────────────── rendu
  const CAT_ICO = { pdj: "sun", plat: "utensils", acc: "carrot", soupe: "bowl", snack: "apple", dessert: "cake", x: "note" };
  const catKey = (c) => CATS[c] || "x";
  const badge = (cls, icon, size = "", isz = 17) => `<span class="badge ${size} ${cls}">${ico(icon, isz)}</span>`;
  const catBadge = (c, size = "", isz = 16) => badge(catCls(c), CAT_ICO[catKey(c)], size, isz);
  const mealBadge = (k, size = "sq", isz = 17) => badge("m-" + k, REPAS_ICO[k], size, isz);
  const plural = (n, s) => `${n} ${s}${n > 1 ? "s" : ""}`;

  function render() {
    document.querySelectorAll("#tabs button[data-view]").forEach((b) => b.classList.toggle("active", b.dataset.view === ui.view));
    ({ planning: vPlanning, recettes: vRecettes, courses: vCourses, budget: vBudget })[ui.view]();
  }
  const onBp = () => render();
  wide.addEventListener("change", onBp); grille.addEventListener("change", onBp);

  // Titre « Semaine 1 ⌄ » qui ouvre la liste des semaines (comme le choix du mois)
  function weekPop() {
    if (!ui.pop) return "";
    return `<div class="pop" role="menu">${Array.from({ length: NB_SEMAINES }, (_, i) => {
      const n = nbRepasSemaine(i + 1);
      return `<button role="menuitem" data-week="${i + 1}"><span class="ck">${ui.semaine === i + 1 ? ico("check", 18) : ""}</span>Semaine ${i + 1}<small>${n ? n + " repas" : "vide"}</small></button>`;
    }).join("")}</div>`;
  }
  const weekTitle = () => `<div class="popwrap"><button class="titlebtn" data-act="weekmenu" aria-haspopup="menu"><h2>Semaine ${ui.semaine}</h2>${ico("chevdown", 22)}</button>${weekPop()}</div>`;
  const weekSub = () => `<div class="popwrap"><button class="titlebtn" data-act="weekmenu" aria-haspopup="menu" style="font-weight:600;color:var(--accent);font-size:14px">Semaine ${ui.semaine}${ico("chevdown", 16)}</button>${weekPop()}</div>`;
  const weekArrows = () => `<button class="iconbtn" data-week="${ui.semaine === 1 ? NB_SEMAINES : ui.semaine - 1}" aria-label="Semaine précédente">${ico("left", 18)}</button>
    <button class="iconbtn" data-week="${ui.semaine === NB_SEMAINES ? 1 : ui.semaine + 1}" aria-label="Semaine suivante">${ico("right", 18)}</button>`;

  // ── Planning
  function vPlanning() {
    const w = ui.semaine;
    const n = nbRepasSemaine(w), cout = budgetSemaine(w);
    $("#view").innerHTML = `
      <div class="head"><div class="titles">${weekTitle()}
        <div class="sub"><span class="pt"></span>${n ? `${n} repas prévu${n > 1 ? "s" : ""}${cout ? ` · ${euro(cout)}` : ""}` : "Aucun repas prévu"}</div></div>
        ${wide.matches ? weekArrows() : ""}
        ${n ? `<button class="iconbtn danger" data-act="clear-week" title="Vider la semaine" aria-label="Vider la semaine">${ico("trash", 19)}</button>` : ""}</div>
      ${grille.matches ? planningGrille(w) : planningJour(w)}`;
  }

  function planningJour(w) {
    const d = ui.jour;
    const notes = data.notes[w] || {};
    const cout = dayCost(w, d);
    return `
      <div class="days" role="tablist">${JOURS.map((j, i) => {
        return `<button role="tab" data-day="${i}" class="${i === d ? "sel" : ""} ${i === AUJOURDHUI ? "today" : ""}" aria-selected="${i === d}">${j.slice(0, 3)}</button>`;
      }).join("")}</div>
      <div class="slabel"><span>${JOURS[d]}${d === AUJOURDHUI ? " · aujourd'hui" : ""}</span><span>${cout ? euro(cout) : ""}</span></div>
      <div class="meals">${repasJour(w, d).map(([k, label]) => {
        const items = cell(w, d, k);
        return `<section class="group">
          <div class="ghead band">${mealBadge(k)}<h3>${label}</h3><button class="addbtn" data-act="add" data-d="${d}" data-m="${k}" aria-label="Ajouter : ${label}">${ico("plus", 20)}</button></div>
          ${items.map((it, idx) => dishRow(it, d, k, idx)).join("")}
        </section>`;
      }).join("")}</div>
      <section class="group" style="margin-top:12px"><div class="row plain" style="cursor:text">${badge("m-aut", "note", "sm", 15)}<textarea class="notes" data-note="${d}" placeholder="Note pour ${JOURS[d].toLowerCase()}…" rows="1">${esc(notes[d] || "")}</textarea></div></section>`;
  }

  function dishRow(it, d, m, idx) {
    const rm = `<button class="x" data-act="rm" data-d="${d}" data-m="${m}" data-i="${idx}" aria-label="Retirer">${ico("x", 16)}</button>`;
    if (!it.r) return `<div class="row plain dish"><span class="txt">${esc(it.t)}</span>${rm}</div>`;
    const r = recette(it.r);
    if (!r) return "";
    const p = it.p || r.portions;
    return `<div class="row plain dish" data-act="open" data-id="${r.id}" tabindex="0">
      <span class="txt">${esc(r.nom)}</span>${rm}</div>`;
  }

  function planningGrille(w) {
    const notes = data.notes[w] || {};
    const rows = repasSemaine(w);
    let h = `<div class="wgrid"><div></div>`;
    h += JOURS.map((j, d) => { const c = dayCost(w, d); return `<div class="dh ${d === AUJOURDHUI ? "today" : ""}"><b>${j}</b><span>${c ? euro(c) : "&nbsp;"}</span></div>`; }).join("");
    for (const [k, label] of rows) {
      h += `<div class="rh">${mealBadge(k, "sm", 15)}${label}</div>`;
      h += JOURS.map((j, d) => {
        const items = peek(w, d, k);
        return `<div class="cellc">${items.map((it, idx) => wcard(it, d, k, idx)).join("")}
          <button class="wadd" data-act="add" data-d="${d}" data-m="${k}" aria-label="Ajouter : ${j}, ${label}">${ico("plus", 16)}</button></div>`;
      }).join("");
    }
    h += `<div class="rh last">${badge("m-aut", "note", "sm", 15)}Notes</div>`;
    h += JOURS.map((j, d) => `<div class="nc last"><textarea class="notes" data-note="${d}" rows="1" placeholder="…" aria-label="Notes ${j}">${esc(notes[d] || "")}</textarea></div>`).join("");
    return h + `</div>`;
  }
  function wcard(it, d, m, idx) {
    const rm = `<button class="x" data-act="rm" data-d="${d}" data-m="${m}" data-i="${idx}" aria-label="Retirer">${ico("x", 14)}</button>`;
    if (!it.r) return `<div class="wcard free"><span class="nm">${esc(it.t)}</span>${rm}</div>`;
    const r = recette(it.r); if (!r) return "";
    return `<div class="wcard ${catCls(r.categorie)}" data-act="open" data-id="${r.id}" tabindex="0" title="${esc(r.nom)} · ${it.p || r.portions} p."><span class="dotc"></span><span class="nm">${esc(r.nom)}</span>${rm}</div>`;
  }

  function dayCost(w, d) {
    let s = 0; const day = (data.planning[w] || {})[d] || {};
    for (const m in day) for (const it of day[m]) { const r = it.r && recette(it.r); if (r) s += coutRecette(r, it.p || r.portions); }
    return s;
  }

  // ── Recettes
  const hay = new WeakMap();
  const texteRecherche = (r) => { let h = hay.get(r); if (h === undefined) { h = norm(r.nom + "\n" + r.ingredients.map((i) => i.produit).join("\n")); hay.set(r, h); } return h; };
  function filtreRecettes() {
    const q = norm(ui.q);
    return data.recettes.filter((r) =>
      (!q || texteRecherche(r).includes(q)) &&
      (!ui.cat || r.categorie === ui.cat) && (!ui.anti || r.anti))
      .sort((a, b) => a.nom.localeCompare(b.nom, "fr"));
  }
  function vRecettes() {
    const cats = data.parametres.categories || [];
    $("#view").innerHTML = `
      <div class="head"><div class="titles"><h2>Recettes</h2><div class="sub" id="rcount"></div></div>
        ${wide.matches ? `<button class="pill" data-act="new">${ico("plus", 18)}Nouvelle recette</button>` : `<button class="iconbtn strong" data-act="new" aria-label="Nouvelle recette">${ico("plus", 22)}</button>`}</div>
      <div class="search">${ico("search", 17)}<input type="search" id="q" placeholder="Rechercher une recette ou un ingrédient" value="${esc(ui.q)}" autocomplete="off"></div>
      <div class="seg segscroll" role="tablist" aria-label="Catégories">
        ${cats.map((c) => `<button class="${c === ui.cat ? "active" : ""}" data-cat="${esc(c)}">${esc(CAT_COURT[c] || c)}</button>`).join("")}
        <button class="${ui.anti ? "active" : ""}" data-anti>Anti-inflam.</button>
      </div>
      <div id="rlist"></div>`;
    renderListeRecettes();
    const on = $(".segscroll .active"); if (on) on.scrollIntoView({ block: "nearest", inline: "center" });
  }
  function renderListeRecettes() {
    const list = filtreRecettes();
    $("#rcount").innerHTML = `<span class="pt"></span>${plural(list.length, "recette")}`;
    if (!list.length) { $("#rlist").innerHTML = `<div class="empty" style="margin-top:14px"><b>Aucune recette trouvée</b>Essaie un autre mot ou une autre catégorie.</div>`; return; }
    const ordre = [...(data.parametres.categories || [])];
    const groupes = new Map(ordre.map((c) => [c, []]));
    for (const r of list) { if (!groupes.has(r.categorie)) groupes.set(r.categorie, []); groupes.get(r.categorie).push(r); }
    $("#rlist").innerHTML = `<div class="shopcols">${[...groupes].filter(([, a]) => a.length).map(([c, arr]) => `<section>
      <div class="slabel"><span>${esc(c || "Sans catégorie")}</span><span>${arr.length}</span></div>
      <div class="group">${arr.map((r) => {
        const t = (+r.prep || 0) + (+r.cuisson || 0);
        const bits = [t ? `${t} min` : "", `${r.portions} p.`, aPrix(r) ? euro(coutRecette(r) / (r.portions || 1)) + "/p." : r.prix || ""].filter(Boolean).join(" · ");
        return `<div class="row plain" data-act="open" data-id="${r.id}" tabindex="0">
          <span class="txt">${esc(r.nom)}<small>${esc(bits)}</small></span>
          <button class="qa" data-act="quick-plan" data-id="${r.id}" title="Ajouter au planning" aria-label="Ajouter ${esc(r.nom)} au planning">${ico("cal_add", 17)}</button></div>`;
      }).join("")}</div></section>`).join("")}</div>`;
  }

  function etapesHtml(etapes) {
    return etapes.map((e) => {
      const m = e.match(/^([A-ZÀ-ÖØ-Þ0-9’' &\-]{3,40}?)\s*[—–:-]\s+(.+)$/);
      return m ? `<li class="sub">${esc(m[1].trim().toLowerCase())}</li><li>${esc(m[2])}</li>` : `<li>${esc(e)}</li>`;
    }).join("");
  }

  function openRecette(id) {
    const r = recette(id); if (!r) return;
    let p = r.portions || 1;
    const body = () => {
      const f = p / (r.portions || 1);
      const prix = aPrix(r);
      return `<div class="mbody">
        <div class="sheethead"><button class="l" data-close>Fermer</button><h2></h2><button class="r" data-edit>Modifier</button></div>
        <div class="rtitle"><h2>${esc(r.nom)}</h2></div>
        <div class="tags">${r.categorie ? `<span class="tag">${esc(r.categorie)}</span>` : ""}${r.anti ? `<span class="tag green">Anti-inflammatoire</span>` : ""}
          ${r.saison ? `<span class="tag">${esc(r.saison)}</span>` : ""}${r.prix ? `<span class="tag">${esc(r.prix)}</span>` : ""}</div>
        <div class="facts">
          <div class="fact">Préparation<b>${r.prep ? r.prep + " min" : "—"}</b></div>
          <div class="fact">Cuisson<b>${r.cuisson ? r.cuisson + " min" : "—"}</b></div>
          <div class="fact">Coût total<b>${prix ? euro(coutRecette(r, p)) : "—"}</b></div>
          <div class="fact">Par portion<b>${prix ? euro(coutRecette(r) / (r.portions || 1)) : "—"}</b></div>
        </div>
        <div class="slabel" style="align-items:center;margin-bottom:-4px"><span>Ingrédients</span>
          <span class="stepper"><button data-p="-1" aria-label="Moins de portions">−</button><input type="number" min="1" id="pp" value="${p}" aria-label="Portions"><button data-p="1" aria-label="Plus de portions">+</button></span></div>
        ${r.ingredients.length ? `<div class="group">${r.ingredients.map((i) => `<div class="row plain ing" style="cursor:default"><span class="q">${esc(qty(i.qte * f, i.unite))}</span><span class="txt">${esc(i.produit)}</span>${+i.prix ? `<span class="val mute">${euro(i.prix * f)}</span>` : ""}</div>`).join("")}</div>`
          : `<div class="empty" style="padding:20px">Aucun ingrédient renseigné.</div>`}
        <div class="slabel" style="margin-bottom:-4px"><span>Préparation</span></div>
        ${r.etapes.length ? `<div class="group"><ol class="steps">${etapesHtml(r.etapes)}</ol></div>` : `<div class="empty" style="padding:20px">Aucune étape renseignée.</div>`}
        ${r.lien ? `<a class="btn" href="${esc(r.lien)}" target="_blank" rel="noopener">${ico("link", 17)}Voir la source</a>` : ""}
        <div class="btnrow"><button class="btn danger" data-del>${ico("trash", 17)}Supprimer</button><button class="btn primary" data-plan>${ico("cal_add", 17)}Planifier</button></div>
      </div>`;
    };
    modal(body(), (box) => {
      box.onclick = (e) => {
        const t = e.target.closest("button") || e.target;
        if (t.dataset.p) { p = Math.max(1, p + +t.dataset.p); box.innerHTML = body(); }
        else if (t.hasAttribute("data-edit")) editRecette(r.id);
        else if (t.hasAttribute("data-plan")) planifier(r.id, p);
        else if (t.hasAttribute("data-del") && confirm(`Supprimer « ${r.nom} » ?`)) {
          data.recettes = data.recettes.filter((x) => x.id !== r.id);
          for (const w in data.planning) for (const d in data.planning[w]) for (const m in data.planning[w][d])
            data.planning[w][d][m] = data.planning[w][d][m].filter((it) => it.r !== r.id);
          persist(); closeModal(); render(); toast("Recette supprimée");
        }
      };
      box.oninput = (e) => { if (e.target.id === "pp") { p = Math.max(1, +e.target.value || 1); const v = e.target.selectionStart; box.innerHTML = body(); const i = $("#pp", box); i.focus(); try { i.setSelectionRange(v, v); } catch {} } };
    });
  }

  const segHtml = (name, arr, cur) => `<div class="seg" data-seg="${name}">${arr.map(([v, l]) => `<button type="button" data-v="${v}" class="${String(v) === String(cur) ? "active" : ""}">${l}</button>`).join("")}</div>`;
  const REPAS_COURT = { pdj: "Petit-déj", dej: "Déjeuner", din: "Dîner", snk: "Snack" };

  function planifier(id, p) {
    const r = recette(id);
    let w = ui.semaine, d = ui.jour, m = /petit|brunch/i.test(r.categorie) ? "pdj" : /snack|goûter|dessert/i.test(r.categorie) ? "snk" : "din";
    const body = () => `<div class="mbody">
      <div class="sheethead"><button class="l" data-close>Annuler</button><h2>Planifier</h2><button class="r" data-ok>Ajouter</button></div>
      <div class="group"><div class="row plain" style="cursor:default"><span class="txt">${esc(r.nom)}</span></div></div>
      <div class="minilbl">Semaine</div>${segHtml("w", Array.from({ length: NB_SEMAINES }, (_, i) => [i + 1, "S" + (i + 1)]), w)}
      <div class="minilbl">Jour</div>${segHtml("d", JOURS.map((j, i) => [i, j.slice(0, 3)]), d)}
      <div class="minilbl">Repas</div>${segHtml("m", REPAS.map(([k]) => [k, REPAS_COURT[k]]), m)}
      <div class="group" style="margin-top:6px"><div class="row plain" style="cursor:default"><span class="txt">Portions</span>
        <span class="stepper"><button type="button" data-pp="-1">−</button><input type="number" id="pp2" min="1" value="${p}"><button type="button" data-pp="1">+</button></span></div></div>
      <button class="btn primary" data-ok>${ico("plus", 18)}Ajouter au ${JOURS[d].toLowerCase()} · semaine ${w}</button></div>`;
    modal(body(), (box) => {
      box.onclick = (e) => {
        const b = e.target.closest("button"); if (!b) return;
        const sg = b.closest("[data-seg]");
        if (sg) { const v = b.dataset.v; if (sg.dataset.seg === "w") w = +v; if (sg.dataset.seg === "d") d = +v; if (sg.dataset.seg === "m") m = v; p = Math.max(1, +$("#pp2", box).value || 1); box.innerHTML = body(); return; }
        if (b.dataset.pp) { const i = $("#pp2", box); i.value = Math.max(1, (+i.value || 1) + +b.dataset.pp); return; }
        if (b.hasAttribute("data-ok")) {
          cell(w, d, m).push({ r: id, p: Math.max(1, +$("#pp2", box).value || 1) });
          persist(); closeModal(); ui.semaine = w; ui.jour = d; saveUi(); render(); toast(`Ajouté : ${JOURS[d]}, semaine ${w}`);
        }
      };
    });
  }

  function pickRecette(d, m) {
    const w = ui.semaine;
    let sel = null, cat = "", q = "";
    const cats = data.parametres.categories || [];
    const list = () => data.recettes.filter((r) => (!q || norm(r.nom).includes(norm(q))) && (!cat || r.categorie === cat))
      .sort((a, b) => a.nom.localeCompare(b.nom, "fr"))
      .map((r) => `<button class="row plain ${sel === r.id ? "sel" : ""}" data-id="${r.id}"><span class="txt">${esc(r.nom)}</span><span class="chev">${ico(sel === r.id ? "check" : "right", 18)}</span></button>`).join("")
      || `<div class="row plain muted" style="cursor:default">Aucune recette. Écris un repas libre plus bas.</div>`;
    modal(`<div class="mbody">
      <div class="sheethead"><button class="l" data-close>Annuler</button><h2 id="ptitle">${JOURS[d]} · ${REPAS_COURT[m] || "Autre"}</h2><button class="r" data-ok>Ajouter</button></div>
      <div class="search" style="margin:0">${ico("search", 17)}<input type="search" id="pq" placeholder="Chercher une recette" autocomplete="off" style="background:var(--surface)"></div>
      ${segHtml("m", REPAS.map(([k]) => [k, REPAS_COURT[k]]), m)}
      <div class="group picker-list" id="pl">${list()}</div>
      <div class="minilbl">Ou un repas libre</div>
      <input type="text" class="field" id="pt" placeholder="ex. Restes, Resto, Pizza">
      <div class="group"><div class="row plain" style="cursor:default"><span class="txt">Portions</span>
        <span class="stepper"><button type="button" data-pp="-1">−</button><input type="number" id="pp3" min="1" placeholder="—"><button type="button" data-pp="1">+</button></span></div></div>
    </div>`, (box) => {
      const qi = $("#pq", box);
      if (wide.matches) qi.focus();
      qi.oninput = () => { q = qi.value; $("#pl", box).innerHTML = list(); };
      box.onclick = (e) => {
        const b = e.target.closest("button"); if (!b) return;
        const sg = b.closest("[data-seg]");
        if (sg) { m = b.dataset.v; sg.querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b)); $("#ptitle", box).textContent = `${JOURS[d]} · ${REPAS_COURT[m]}`; return; }
        if (b.dataset.cat !== undefined) { cat = b.dataset.cat; box.querySelectorAll("#pc .chip").forEach((x) => x.classList.toggle("on", x === b)); $("#pl", box).innerHTML = list(); return; }
        if (b.dataset.id) {
          sel = sel === b.dataset.id ? null : b.dataset.id; $("#pl", box).innerHTML = list();
          const pp = $("#pp3", box); if (sel && !pp.value) pp.placeholder = recette(sel).portions;
          return;
        }
        if (b.dataset.pp) { const i = $("#pp3", box); i.value = Math.max(1, (+i.value || +i.placeholder || 1) + +b.dataset.pp); return; }
        if (b.hasAttribute("data-ok")) {
          const txt = $("#pt", box).value.trim();
          if (sel) { const p = +$("#pp3", box).value; cell(w, d, m).push({ r: sel, p: p > 0 ? p : recette(sel).portions }); }
          else if (txt) cell(w, d, m).push({ t: txt });
          else return toast("Choisis une recette ou écris un repas");
          persist(); closeModal(); render(); toast(`Ajouté au ${REPAS_COURT[m].toLowerCase()} de ${JOURS[d].toLowerCase()}`);
        }
      };
      $("#pl", box).ondblclick = () => sel && $("[data-ok]", box).click();
    });
  }

  function editRecette(id) {
    const isNew = !id;
    const r = isNew ? { id: uid(), nom: "", categorie: "", anti: false, prep: "", cuisson: "", portions: 2, saison: "", prix: "", lien: "", ingredients: [], etapes: [] }
      : structuredClone(recette(id));
    const P = data.parametres;
    const opts = (arr, v) => `<option value=""></option>` + (arr || []).map((x) => `<option ${x === v ? "selected" : ""}>${esc(x)}</option>`).join("");
    const ingRow = (i = {}) => `<div class="ing-row">
      <input type="text" list="dl-ing" placeholder="Produit" value="${esc(i.produit)}" data-f="produit">
      <input type="number" step="any" placeholder="Qté" value="${i.qte ?? ""}" data-f="qte">
      <input type="text" list="dl-unit" placeholder="Unité" value="${esc(i.unite)}" data-f="unite">
      <input class="p" type="number" step="any" placeholder="€" value="${i.prix ?? ""}" data-f="prix">
      <button type="button" data-rmrow aria-label="Retirer">${ico("x", 16)}</button></div>`;
    modal(`<div class="mbody">
      <div class="sheethead"><button class="l" data-close>Annuler</button><h2>${isNew ? "Nouvelle recette" : "Modifier"}</h2><button class="r" data-save>Enregistrer</button></div>
      <div class="form">
        <label class="full">Nom<input type="text" id="f-nom" value="${esc(r.nom)}" placeholder="ex. Curry de lentilles" required></label>
        <label>Catégorie<select id="f-cat">${opts(P.categories, r.categorie)}</select></label>
        <label>Portions<input type="number" min="1" id="f-por" value="${r.portions}"></label>
        <label>Préparation (min)<input type="number" min="0" id="f-prep" value="${r.prep ?? ""}"></label>
        <label>Cuisson (min)<input type="number" min="0" id="f-cui" value="${r.cuisson ?? ""}"></label>
        <label>Saison<select id="f-sai">${opts(P.saisons, r.saison)}</select></label>
        <label>Prix<select id="f-prix">${opts(P.prix, r.prix)}</select></label>
        <label class="full">Lien (optionnel)<input type="text" id="f-lien" value="${esc(r.lien)}" placeholder="https://…"></label>
        <label class="check full"><input type="checkbox" id="f-anti" ${r.anti ? "checked" : ""}> Recette anti-inflammatoire</label>
      </div>
      <div class="minilbl">Ingrédients · prix pour la quantité indiquée</div>
      <div class="ings"><div id="ings">${(r.ingredients.length ? r.ingredients : [{}]).map(ingRow).join("")}</div>
        <button type="button" class="btn small" data-addrow>${ico("plus", 15)}Ingrédient</button></div>
      <div class="minilbl">Étapes · une par ligne</div>
      <textarea class="field" id="f-etapes" rows="7">${esc(r.etapes.join("\n"))}</textarea>
      <datalist id="dl-ing">${(P.ingredients || []).map((x) => `<option value="${esc(x)}">`).join("")}</datalist>
      <datalist id="dl-unit">${(P.unites || []).map((x) => `<option value="${esc(x)}">`).join("")}</datalist>
      <button class="btn primary" data-save>Enregistrer</button></div>`, (box) => {
      box.onclick = (e) => {
        const t = e.target.closest("button") || e.target;
        if (t.hasAttribute("data-addrow")) $("#ings", box).insertAdjacentHTML("beforeend", ingRow());
        if (t.hasAttribute("data-rmrow")) t.closest(".ing-row").remove();
        if (!t.hasAttribute("data-save")) return;
        const nom = $("#f-nom", box).value.trim();
        if (!nom) { $("#f-nom", box).focus(); return toast("Donne un nom à la recette"); }
        const n = (s) => { const v = $(s, box).value; return v === "" ? null : +v; };
        Object.assign(r, {
          nom, categorie: $("#f-cat", box).value, portions: Math.max(1, n("#f-por") || 1), prep: n("#f-prep"), cuisson: n("#f-cui"),
          saison: $("#f-sai", box).value, prix: $("#f-prix", box).value, lien: $("#f-lien", box).value.trim(), anti: $("#f-anti", box).checked,
          etapes: $("#f-etapes", box).value.split("\n").map((s) => s.trim()).filter(Boolean),
          ingredients: [...box.querySelectorAll(".ing-row")].map((row) => {
            const g = (f) => row.querySelector(`[data-f=${f}]`).value.trim();
            return { produit: g("produit"), qte: +g("qte") || 0, unite: g("unite"), prix: +g("prix") || 0 };
          }).filter((i) => i.produit),
        });
        for (const i of r.ingredients) if (!(P.ingredients ||= []).some((x) => norm(x) === norm(i.produit))) P.ingredients.push(i.produit);
        if (isNew) data.recettes.push(r); else data.recettes[data.recettes.findIndex((x) => x.id === r.id)] = r;
        persist(); closeModal(); render(); toast("Recette enregistrée");
        openRecette(r.id);
      };
    });
  }

  // Anneau de progression
  function ring(frac, center, size = 168) {
    const R = 70, C = 2 * Math.PI * R, f = Math.max(0, Math.min(1, frac));
    return `<div class="ring" style="width:${size}px;height:${size}px"><svg viewBox="0 0 168 168" aria-hidden="true">
      <circle cx="84" cy="84" r="${R}" fill="none" stroke="var(--g100)" stroke-width="16"/>
      <circle cx="84" cy="84" r="${R}" fill="none" stroke="var(--g500)" stroke-width="16" stroke-linecap="round" stroke-dasharray="${f * C} ${C}" ${f === 0 ? 'stroke-opacity="0"' : ""}/>
    </svg><div class="c">${center}</div></div>`;
  }

  // ── Courses
  const heroCourses = (nTot, nPris, nRayons, total) => `<div class="hero">${ring(nPris / nTot, `<small>À prendre</small><b>${nTot - nPris}</b><small>sur ${nTot}</small>`)}
        <div class="foot"><div><b>${nPris}</b>dans le panier</div><div><b>${nRayons}</b>rayons</div><div><b>${total ? euro(total) : "—"}</b>estimation</div></div></div>`;
  function majCourses() {
    const v = $("#view"), all = v.querySelectorAll(".shopcols .tick");
    const pris = v.querySelectorAll(".shopcols .tick:checked").length;
    const h = $(".hero", v);
    if (h) {
      const total = listeCourses(ui.semaine).reduce((s, e) => s + e.prix, 0);
      h.outerHTML = heroCourses(all.length, pris, v.querySelectorAll(".shopcols section").length - (data.courses[ui.semaine].extras.length ? 1 : 0), total);
    }
    v.querySelectorAll(".shopcols section").forEach((s) => { const c = s.querySelector(".slabel span:last-child"); if (c) c.textContent = s.querySelectorAll(".tick:not(:checked)").length; });
    const u = $("[data-act=uncheck]", v); if (u) u.hidden = !pris;
  }
  function vCourses() {
    const w = ui.semaine;
    const c = (data.courses[w] ||= { coches: {}, extras: [] });
    const list = listeCourses(w);
    const total = list.reduce((s, e) => s + e.prix, 0);
    const nTot = list.length + c.extras.length;
    const nPris = list.filter((e) => c.coches[e.key]).length + c.extras.filter((x) => x.done).length;
    const groupes = new Map(ORDRE_RAYONS.map((r) => [r, []]));
    for (const e of list) groupes.get(rayon(e.produit)).push(e);
    const item = (e) => `<label class="row ${c.coches[e.key] ? "done" : ""}">
        <input type="checkbox" class="tick" data-key="${esc(e.key)}" ${c.coches[e.key] ? "checked" : ""}>
        <span class="txt"><span>${esc(e.produit)}</span></span>
        <span class="val mute">${esc(qty(e.qte, e.unite))}</span></label>`;
    const sortDone = (a, b) => (!!c.coches[a.key]) - (!!c.coches[b.key]);
    $("#view").innerHTML = `
      <div class="head"><div class="titles"><h2>Courses</h2><div class="sub">${weekSub()}</div></div>
        <button class="iconbtn" data-act="copy" title="Copier la liste" aria-label="Copier la liste">${ico("copy", 18)}</button>
        <button class="iconbtn" data-act="print" title="Imprimer" aria-label="Imprimer">${ico("print", 18)}</button>
        <button class="iconbtn" data-act="uncheck" title="Tout décocher" aria-label="Tout décocher" ${nPris ? "" : "hidden"}>${ico("undo", 18)}</button></div>
      ${nTot ? heroCourses(nTot, nPris, [...groupes].filter(([, a]) => a.length).length, total) : ""}
      <form class="addline" id="addExtra"><input type="text" class="field" id="extra" placeholder="Ajouter un article (ex. papier toilette)" autocomplete="off"><button aria-label="Ajouter">${ico("plus", 20)}</button></form>
      ${nTot ? `<div class="shopcols">
        ${c.extras.length ? `<section><div class="slabel"><span>Ajouts perso</span><span>${c.extras.filter((x) => !x.done).length}</span></div><div class="group">
          ${[...c.extras].sort((a, b) => a.done - b.done).map((x) => `<label class="row ${x.done ? "done" : ""}">
            <input type="checkbox" class="tick" data-extra="${x.id}" ${x.done ? "checked" : ""}><span class="txt"><span>${esc(x.txt)}</span></span>
            <button class="x" data-rmextra="${x.id}" aria-label="Retirer">${ico("x", 16)}</button></label>`).join("")}</div></section>` : ""}
        ${[...groupes].filter(([, arr]) => arr.length).map(([nom, arr]) => `<section><div class="slabel"><span>${nom}</span><span>${arr.filter((e) => !c.coches[e.key]).length}</span></div>
          <div class="group">${[...arr].sort(sortDone).map(item).join("")}</div></section>`).join("")}
      </div>` : `<div class="empty" style="margin-top:14px"><b>Liste vide</b>Ajoute des recettes au planning de la semaine ${w} : la liste se remplit toute seule.</div>`}`;
  }

  // ── Budget
  function vBudget() {
    const weeks = Array.from({ length: NB_SEMAINES }, (_, i) => budgetSemaine(i + 1));
    const max = Math.max(...weeks, 1);
    const pleines = weeks.filter((v) => v > 0);
    const moy = pleines.length ? pleines.reduce((a, b) => a + b, 0) / pleines.length : 0;
    const w = ui.semaine;
    const byRec = new Map();
    for (const it of itemsSemaine(w)) {
      const r = recette(it.r); if (!r) continue;
      const e = byRec.get(r.id) || { r, fois: 0, portions: 0, cout: 0 };
      e.fois++; e.portions += it.p || r.portions; e.cout += coutRecette(r, it.p || r.portions); byRec.set(r.id, e);
    }
    const rows = [...byRec.values()].sort((a, b) => b.cout - a.cout);
    const portions = rows.reduce((s, e) => s + e.portions, 0);
    const sansPrix = rows.filter((e) => !aPrix(e.r)).length;
    const H = 120;
    $("#view").innerHTML = `
      <div class="head"><div class="titles"><h2>Budget</h2><div class="sub">${weekSub()}</div></div></div>
      <div class="chart">
        <div class="lbl">Semaine ${w}</div>
        <div class="big">${euro(weeks[w - 1])} <small>${portions ? `· ${euro(weeks[w - 1] / portions)} par portion` : ""}</small></div>
        <div class="bars">
          ${moy ? `<div class="avg" style="bottom:${22 + (moy / max) * H}px"><span>moy.</span></div>` : ""}
          ${weeks.map((v, i) => `<button class="bcol ${i + 1 === w ? "sel" : ""}" data-week="${i + 1}" aria-label="Semaine ${i + 1} : ${euro(v)}">
            <span class="bv">${v ? Math.round(v) + " €" : "—"}</span><span class="bb" style="height:${(v / max) * H}px"></span><span class="bl">S${i + 1}</span></button>`).join("")}
        </div>
        <div class="legend"><span><i style="background:var(--g300)"></i>Autres semaines</span><span><i style="background:var(--strong)"></i>Semaine choisie</span></div>
      </div>
      <div class="slabel"><span>Bilan</span></div>
      <div class="group">
        <div class="row plain" style="cursor:default"><span class="txt">Semaine ${w}</span><span class="val">${euro(weeks[w - 1])}</span></div>
        <div class="row plain" style="cursor:default"><span class="txt">Coût moyen par portion</span><span class="val">${euro(portions ? weeks[w - 1] / portions : 0)}</span></div>
        <div class="row plain" style="cursor:default"><span class="txt">Moyenne par semaine</span><span class="val">${euro(moy)}</span></div>
        <div class="row plain" style="cursor:default"><span class="txt">Total des ${NB_SEMAINES} semaines</span><span class="val pos">${euro(weeks.reduce((a, b) => a + b, 0))}</span></div>
      </div>
      <div class="slabel"><span>Recettes de la semaine ${w}</span><span>${rows.length || ""}</span></div>
      ${rows.length ? `<div class="group">${rows.map((e) => `<div class="row plain" data-act="open" data-id="${e.r.id}" tabindex="0">
        <span class="txt">${esc(e.r.nom)}<small>${e.fois > 1 ? e.fois + " fois · " : ""}${plural(e.portions, "portion")}</small></span>
        <span class="val ${aPrix(e.r) ? "" : "mute"}">${aPrix(e.r) ? euro(e.cout) : "prix ?"}</span></div>`).join("")}</div>`
        : `<div class="empty"><b>Rien cette semaine</b>Aucune recette planifiée en semaine ${w}.</div>`}
      <p class="note-s">Estimation basée sur les prix saisis dans chaque recette, ajustés au nombre de portions planifiées.${sansPrix ? ` ${sansPrix} recette${sansPrix > 1 ? "s" : ""} de cette semaine n'${sansPrix > 1 ? "ont" : "a"} pas encore de prix.` : ""}</p>`;
  }

  // ───────────────────────── modale
  function modal(html, setup) {
    const dlg = $("#modal"), box = $("#modalBody");
    box.innerHTML = html;
    box.onclick = null; box.oninput = null;
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
    setup && setup(box);
  }
  function closeModal() { $("#modal").close(); }
  $("#modal").addEventListener("click", (e) => {
    if (e.target.closest("[data-close]") || e.target === $("#modal")) closeModal();
  });

  // Réglages / synchronisation
  function openSync() {
    const conf = OneDrive.configured(), con = OneDrive.connected();
    modal(`<div class="mbody">
      <div class="sheethead"><button class="l" data-close>Fermer</button><h2>OneDrive & données</h2><span></span></div>
      ${!conf ? `<p>La synchronisation OneDrive n'est pas encore activée : renseigne l'identifiant d'application dans <b>config.js</b> (voir le README). En attendant, tes données sont enregistrées dans ce navigateur.</p>`
        : con ? `<p>Connecté en tant que <b>${esc(OneDrive.user() || "ton compte Microsoft")}</b>. Tes données sont enregistrées dans OneDrive › Applications, et partagées entre tous tes appareils.</p>
          <div class="btnrow"><button class="btn" data-sync>Synchroniser</button><button class="btn danger" data-logout>Se déconnecter</button></div>`
        : `<p>Connecte ton compte Microsoft pour enregistrer tes recettes et plannings dans ton OneDrive et les retrouver sur tous tes appareils.</p>
          <button class="btn primary" data-login>Se connecter à OneDrive</button>
          <details><summary class="muted" style="cursor:pointer;font-size:13px">Erreur « redirect_uri » ? Adresse à mettre dans Azure</summary>
            <p style="font-size:13px;margin:8px 0">Dans Azure › ton application › <b>Authentification</b>, la plateforme doit être <b>Application monopage (SPA)</b> avec exactement cette adresse :</p>
            <div style="display:flex;gap:6px"><input type="text" class="field" readonly value="${esc(OneDrive.redirectUri)}" onclick="this.select()"><button class="btn small" data-copyuri>Copier</button></div>
          </details>`}
      <div class="minilbl">Sauvegarde manuelle</div>
      <div class="btnrow" style="flex-wrap:wrap">
        <button class="btn" data-export>Exporter (.json)</button>
        <label class="btn">Importer<input type="file" accept=".json,application/json" data-import hidden></label>
        <button class="btn danger" data-reset>Réinitialiser</button>
      </div>
      <p class="muted" style="font-size:13px;margin:0">Dernière modification : ${new Date(data.majLe).toLocaleString("fr-FR")}</p>
    </div>`, (box) => {
      box.onclick = async (e) => {
        const t = e.target;
        if (t.hasAttribute("data-copyuri")) navigator.clipboard?.writeText(OneDrive.redirectUri).then(() => toast("Adresse copiée"));
        if (t.hasAttribute("data-login")) OneDrive.login().catch((er) => toast(er.message));
        if (t.hasAttribute("data-logout")) { OneDrive.logout(); meta = { etag: null, dirty: true }; lsSet("menu.meta", meta); setSync("", "Local"); closeModal(); toast("Déconnecté — données conservées ici"); }
        if (t.hasAttribute("data-sync")) { closeModal(); await pull(); }
        if (t.hasAttribute("data-export")) {
          const a = document.createElement("a");
          a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: "application/json" }));
          a.download = `menu-de-la-semaine-${new Date().toISOString().slice(0, 10)}.json`; a.click();
        }
        if (t.hasAttribute("data-reset") && confirm("Remettre l'application à zéro ? Le planning et les recettes ajoutées seront effacés (les recettes de ton fichier Menu sont restaurées).")) {
          data = emptyData(await (await fetch("data/initial.json")).json()); persist(); closeModal(); render();
        }
      };
      $("[data-import]", box).onchange = async (e) => {
        try {
          const d = JSON.parse(await e.target.files[0].text());
          if (!Array.isArray(d.recettes)) throw 0;
          data = d; persist(); closeModal(); render(); toast("Données importées");
        } catch { toast("Fichier invalide"); }
      };
    });
  }

  // ───────────────────────── événements globaux
  $("#tabs").onclick = (e) => { const b = e.target.closest("button[data-view]"); if (!b) return; ui.pop = false; ui.view = b.dataset.view; saveUi(); render(); scrollTo(0, 0); };
  $("#syncBtn").onclick = openSync;
  // Bouton + de l'en-tête du planning : propose le repas correspondant à l'heure
  function ajoutRapide() {
    const h = new Date().getHours();
    const m = h < 10 ? "pdj" : h < 14 ? "dej" : h < 17 ? "snk" : "din";
    pickRecette(ui.jour, m);
  }
  document.addEventListener("click", (e) => { if (ui.pop && !e.target.closest(".popwrap")) { ui.pop = false; render(); } });

  const view = $("#view");
  view.addEventListener("click", (e) => {
    const t = e.target.closest("[data-week],[data-day],[data-cat],[data-anti],[data-act],[data-rmextra]"); if (!t) return;
    if (t.dataset.act === "weekmenu") { ui.pop = !ui.pop; return render(); }
    if (t.dataset.week) { ui.semaine = +t.dataset.week; ui.pop = false; saveUi(); return render(); }
    if (t.dataset.day) { ui.jour = +t.dataset.day; return render(); }
    // Toucher une catégorie la sélectionne ; la toucher à nouveau réaffiche toutes les recettes
    if (t.dataset.cat !== undefined) { ui.cat = ui.cat === t.dataset.cat ? "" : t.dataset.cat; saveUi(); return vRecettes(); }
    if (t.hasAttribute("data-anti")) { ui.anti = !ui.anti; saveUi(); return vRecettes(); }
    if (t.dataset.rmextra) { e.preventDefault(); const c = data.courses[ui.semaine]; c.extras = c.extras.filter((x) => x.id !== t.dataset.rmextra); persist(); return render(); }
    const a = t.dataset.act;
    if (a === "add") pickRecette(+t.dataset.d, t.dataset.m);
    if (a === "rm") { e.stopPropagation(); cell(ui.semaine, +t.dataset.d, t.dataset.m).splice(+t.dataset.i, 1); persist(); render(); }
    if (a === "quick-plan") { e.stopPropagation(); const r = recette(t.dataset.id); planifier(r.id, r.portions || 1); return; }
    if (a === "open" && !e.target.closest("[data-act=rm],[data-act=quick-plan]")) openRecette(t.dataset.id);
    if (a === "new") editRecette(null);
    if (a === "quick-add") ajoutRapide();
    if (a === "clear-week" && confirm(`Vider tout le planning de la semaine ${ui.semaine} ?`)) { data.planning[ui.semaine] = {}; data.notes[ui.semaine] = {}; persist(); render(); }
    if (a === "uncheck") { const c = data.courses[ui.semaine]; c.coches = {}; c.extras.forEach((x) => (x.done = false)); persist(); render(); }
    if (a === "print") print();
    if (a === "copy") {
      const c = data.courses[ui.semaine];
      const groupes = new Map();
      for (const x of listeCourses(ui.semaine).filter((x) => !c.coches[x.key])) { const r = rayon(x.produit); (groupes.get(r) || groupes.set(r, []).get(r)).push(x); }
      const txt = ORDRE_RAYONS.filter((r) => groupes.has(r)).map((r) => `${r.toUpperCase()}\n` + groupes.get(r).map((x) => `• ${x.produit} — ${qty(x.qte, x.unite)}`).join("\n"))
        .concat(c.extras.filter((x) => !x.done).length ? ["AJOUTS\n" + c.extras.filter((x) => !x.done).map((x) => `• ${x.txt}`).join("\n")] : []).join("\n\n");
      navigator.clipboard?.writeText(txt).then(() => toast("Liste copiée"), () => toast("Copie impossible"));
    }
  });
  view.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches("[data-act=open]")) openRecette(e.target.dataset.id); });
  view.addEventListener("change", (e) => {
    const t = e.target, c = data.courses[ui.semaine];
    if (t.dataset.key || t.dataset.extra) {
      if (t.dataset.key) c.coches[t.dataset.key] = t.checked; else c.extras.find((x) => x.id === t.dataset.extra).done = t.checked;
      persist(); t.closest(".row").classList.toggle("done", t.checked); majCourses();
    }
    if (t.dataset.note !== undefined) { (data.notes[ui.semaine] ||= {})[t.dataset.note] = t.value; persist(); }
  });
  view.addEventListener("input", (e) => {
    if (e.target.id === "q") {
      ui.q = e.target.value;
      cancelAnimationFrame(vRecettes.raf); vRecettes.raf = requestAnimationFrame(() => { saveUi(); renderListeRecettes(); });
    }
  });
  view.addEventListener("submit", (e) => {
    if (e.target.id !== "addExtra") return; e.preventDefault();
    const v = $("#extra").value.trim(); if (!v) return;
    data.courses[ui.semaine].extras.push({ id: uid(), txt: v, done: false }); persist(); render(); $("#extra").focus();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && OneDrive.connected() && !meta.dirty) pull({ silent: true });
  });

  // Quand une nouvelle version du fichier Excel est publiée : remplace les recettes du modèle
  // et le planning par ceux du fichier, en gardant les recettes ajoutées dans l'appli,
  // les notes et les listes de courses.
  let base = null;
  async function migrate() {
    if (!base || (data.modele || 1) >= (base.modele || 1)) return false;
    const neufs = new Set(base.recettes.map((r) => r.id));
    const perso = data.recettes.filter((r) => !neufs.has(r.id) && !r.id.includes("-"));
    data.recettes = [...base.recettes, ...perso];
    data.parametres = base.parametres;
    data.planning = structuredClone(base.planning || {});
    data.modele = base.modele;
    return true;
  }

  // ───────────────────────── tirer vers le bas pour rafraîchir (comme dans les apps iPhone)
  (function pullToRefresh() {
    const el = $("#ptr"), SEUIL = 72, MAX = 110;
    let y0 = null, dy = 0, actif = false;
    const bloque = () => $("#modal").open || ui.pop;
    const poser = (d, anim) => {
      el.style.transition = anim ? "transform .25s ease, opacity .25s" : "none";
      el.style.transform = `translate(-50%, ${Math.min(d, MAX) - 56}px) rotate(${d * 3}deg)`;
      el.style.opacity = Math.min(1, d / SEUIL);
      el.classList.toggle("ready", d >= SEUIL);
    };
    addEventListener("touchstart", (e) => {
      if (scrollY > 0 || bloque() || e.touches.length > 1) return;
      y0 = e.touches[0].clientY; dy = 0; actif = false;
    }, { passive: true });
    addEventListener("touchmove", (e) => {
      if (y0 === null) return;
      const d = e.touches[0].clientY - y0;
      if (d <= 0 || scrollY > 0) { if (actif) poser(0, true); y0 = actif ? y0 : null; actif = false; return; }
      actif = true; dy = d * 0.55; poser(dy, false);
      if (e.cancelable) e.preventDefault();
    }, { passive: false });
    addEventListener("touchend", () => {
      if (y0 === null) return;
      y0 = null;
      if (!actif) return;
      actif = false;
      if (dy < SEUIL) return poser(0, true);
      el.classList.add("loading"); poser(SEUIL, true);
      if (navigator.vibrate) navigator.vibrate(8);
      flushLocal();
      // Recharge l'appli : dernière version publiée + données OneDrive à jour
      setTimeout(() => location.reload(), 350);
    });
  })();

  // ───────────────────────── démarrage
  const chargerModele = () => fetch("data/initial.json", { cache: "no-cache" }).then((r) => r.json()).catch(() => null);
  (async function start() {
    data = lsGet(LS_DATA);
    if (!data) {
      base = await chargerModele();
      data = emptyData(base || {}); lsSet(LS_DATA, data);
      render();
    } else {
      render(); // affichage immédiat, sans attendre le réseau
      chargerModele().then(async (b) => { base = b; if (await migrate()) { lsSet(LS_DATA, data); render(); } });
    }
    if (!OneDrive.configured()) return setSync("", "Local");
    try { await OneDrive.handleRedirect(); } catch (e) { toast(e.message); }
    if (OneDrive.connected()) await pull({});
    else setSync("", "Se connecter");
  })();
})();
