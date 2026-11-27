import { DEALS, SOURCES, SALE_WINDOWS, STORE_SEARCH, CHECKED_AT, pct, saved, verdict } from "./data.js";

const $ = (s) => document.querySelector(s);
const money = (n) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
const CATS = [...new Set(DEALS.map((d) => d.cat))];
const STORES = [...new Set(DEALS.map((d) => d.store))];

const state = { q: "", cat: "", store: "", min: 0, sort: "pct", real: false, deal: "" };

function readHash() {
  const h = new URLSearchParams(location.hash.slice(1));
  state.q = h.get("q") || "";
  state.cat = h.get("cat") || "";
  state.store = h.get("store") || "";
  state.min = Number(h.get("min") || 0);
  state.sort = h.get("sort") || "pct";
  state.real = h.get("real") === "1";
  state.deal = h.get("deal") || "";
}
function writeHash() {
  const h = new URLSearchParams();
  if (state.q) h.set("q", state.q);
  if (state.cat) h.set("cat", state.cat);
  if (state.store) h.set("store", state.store);
  if (state.min) h.set("min", String(state.min));
  if (state.sort !== "pct") h.set("sort", state.sort);
  if (state.real) h.set("real", "1");
  if (state.deal) h.set("deal", state.deal);
  const s = h.toString();
  history.replaceState(null, "", s ? "#" + s : location.pathname + location.search);
}

function filtered() {
  let list = DEALS.filter((d) => {
    if (state.cat && d.cat !== state.cat) return false;
    if (state.store && d.store !== state.store) return false;
    if (pct(d) < state.min) return false;
    if (state.real && pct(d) < 30) return false;
    if (state.q) {
      const hay = (d.name + " " + d.store + " " + d.cat).toLowerCase();
      if (!hay.includes(state.q.toLowerCase())) return false;
    }
    return true;
  });
  const by = {
    pct: (a, b) => pct(b) - pct(a) || saved(b) - saved(a),
    saved: (a, b) => saved(b) - saved(a),
    "price-asc": (a, b) => a.sale - b.sale,
    "price-desc": (a, b) => b.sale - a.sale,
  }[state.sort] || ((a, b) => pct(b) - pct(a));
  return list.sort(by);
}

function renderStats() {
  const totalSaved = DEALS.reduce((s, d) => s + saved(d), 0);
  const avg = Math.round(DEALS.reduce((s, d) => s + pct(d), 0) / DEALS.length);
  const real = DEALS.filter((d) => pct(d) >= 40).length;
  const best = DEALS.slice().sort((a, b) => pct(b) - pct(a))[0];
  $("#stats").innerHTML = [
    [DEALS.length + " deals", "checked " + CHECKED_AT],
    [STORES.length + " stores", "Amazon · Best Buy · Walmart · Target · B&H"],
    [money(totalSaved) + " total saved", "if you bought one of each"],
    [avg + "% avg. discount", real + " REAL DEALs at 40%+ off"],
    ["Best: −" + pct(best) + "%", best.name.split(",")[0].slice(0, 42)],
  ].map(([b, s]) => `<div class="stat"><b>${b}</b><span>${s}</span></div>`).join("");
}

function renderControls() {
  $("#cats").innerHTML = ["", ...CATS].map((c) =>
    `<button class="chip" data-cat="${c}" aria-pressed="${state.cat === c}">${c || "All categories"}</button>`).join("");
  const sel = $("#store");
  if (sel.options.length <= 1) STORES.forEach((s) => sel.add(new Option(s, s)));
  $("#q").value = state.q;
  sel.value = state.store;
  $("#mindisc").value = String(state.min);
  $("#sort").value = state.sort;
  $("#realonly").checked = state.real;
}

function card(d) {
  const v = verdict(d);
  return `<article class="card" data-id="${d.id}" tabindex="0" role="button" aria-label="${d.name} at ${d.store}">
    <div class="topline"><span class="store">${d.store} · ${d.cat}</span><span class="badge ${v.cls}">${v.label}</span></div>
    <h3>${d.name}</h3>
    <div class="price"><span class="now">${money(d.sale)}</span><span class="was">${money(d.was)}</span><span class="off">−${pct(d)}%</span></div>
    <div class="save">You save ${money(saved(d))} · ${v.blurb}</div>
    <p class="note">${d.note}</p>
    <div class="foot"><span>Checked ${CHECKED_AT}</span><span>Source: ${SOURCES[d.src].label.split(",")[0]}</span></div>
  </article>`;
}

function renderGrid() {
  const list = filtered();
  $("#grid").innerHTML = list.map(card).join("");
  $("#empty").hidden = list.length > 0;
  $("#meta").textContent = list.length === DEALS.length
    ? `Showing all ${list.length} deals, sorted by ${$("#sort").selectedOptions[0].textContent.toLowerCase()}.`
    : `Showing ${list.length} of ${DEALS.length} deals.`;
}

function renderWindows() {
  $("#windows").innerHTML = "<tr><th>Store</th><th>Black Friday window</th><th>Note</th></tr>" +
    SALE_WINDOWS.map((w) => `<tr><td><strong>${w.store}</strong></td><td>${w.window}</td><td>${w.note}</td></tr>`).join("");
  $("#sources").innerHTML = Object.values(SOURCES).map((s) =>
    `<li><a href="${s.url}" target="_blank" rel="noopener">${s.label}</a></li>`).join("");
}

function openDeal(id) {
  const d = DEALS.find((x) => x.id === id);
  if (!d) return;
  const v = verdict(d);
  const dlg = $("#detail");
  dlg.innerHTML = `<div class="inner">
    <button class="close" id="dlg-close">Close ✕</button>
    <span class="badge ${v.cls}">${v.label} · −${pct(d)}%</span>
    <h2>${d.name}</h2>
    <div class="price"><span class="now">${money(d.sale)}</span><span class="was">${money(d.was)}</span></div>
    <div class="save">You save ${money(saved(d))} · ${v.blurb}</div>
    <p>${d.note}</p>
    <dl>
      <dt>Store</dt><dd>${d.store} · ${d.cat}</dd>
      <dt>Checked</dt><dd>${CHECKED_AT} — price read in the source below</dd>
      <dt>Source</dt><dd><a href="${SOURCES[d.src].url}" target="_blank" rel="noopener">${SOURCES[d.src].label}</a></dd>
      <dt>Usual price</dt><dd>${money(d.was)} as stated by the source${d.store === "Best Buy" ? " (Best Buy states the saving; usual = sale + saving)" : ""}</dd>
    </dl>
    <div class="actions">
      <a class="btn btn-primary" href="${STORE_SEARCH[d.store](d.q)}" target="_blank" rel="noopener">View at ${d.store} ↗</a>
      <a class="btn btn-ghost" href="${SOURCES[d.src].url}" target="_blank" rel="noopener">Read the source ↗</a>
    </div>
    <p class="fine">Prices move hourly in Black Friday week — confirm the live price at the store before you buy.</p>
  </div>`;
  dlg.showModal();
  $("#dlg-close").onclick = () => { dlg.close(); state.deal = ""; writeHash(); };
  dlg.addEventListener("close", () => { state.deal = ""; writeHash(); }, { once: true });
}

function render() { renderStats(); renderControls(); renderGrid(); }

$("#q").addEventListener("input", (e) => { state.q = e.target.value; writeHash(); renderGrid(); });
$("#cats").addEventListener("click", (e) => {
  const b = e.target.closest("[data-cat]"); if (!b) return;
  state.cat = b.dataset.cat; writeHash(); render();
});
$("#store").addEventListener("change", (e) => { state.store = e.target.value; writeHash(); renderGrid(); });
$("#mindisc").addEventListener("change", (e) => { state.min = Number(e.target.value); writeHash(); renderGrid(); });
$("#sort").addEventListener("change", (e) => { state.sort = e.target.value; writeHash(); renderGrid(); });
$("#realonly").addEventListener("change", (e) => { state.real = e.target.checked; writeHash(); renderGrid(); });
$("#grid").addEventListener("click", (e) => {
  const c = e.target.closest("[data-id]"); if (!c) return;
  state.deal = c.dataset.id; writeHash(); openDeal(state.deal);
});
$("#grid").addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  const c = e.target.closest("[data-id]"); if (!c) return;
  state.deal = c.dataset.id; writeHash(); openDeal(state.deal);
});
window.addEventListener("hashchange", () => { readHash(); render(); if (state.deal) openDeal(state.deal); });

$("#checked-at").textContent = CHECKED_AT;
readHash();
renderWindows();
render();
if (state.deal) openDeal(state.deal);
