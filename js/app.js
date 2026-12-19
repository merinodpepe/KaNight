// Aprieto · Pepe Flock. JS sin dependencias.

const CATS = {
  dilema:    { nombre: "Dilema",          remate: "Elige y <b>defiéndelo</b>. La otra persona puede rebatir." },
  prefieres: { nombre: "¿Qué prefieres?", remate: "Elige una y explica <b>por qué</b>." },
  loca:      { nombre: "Situación loca",  remate: "Cuéntalo <b>con detalle</b>. Nada de «no sé»." },
  confiesa:  { nombre: "Confiesa",        remate: "Sin trampas. Si pasas, <b>pagas</b>." },
  sobreti:   { nombre: "Sobre ti",        remate: "Responde y luego le toca a <b>la otra persona</b>." },
  reto:      { nombre: "Mini reto",       remate: "Si te niegas, te toca una de <b>Confiesa</b>." },
};
const NIVELES = ["", "Suave", "Medio", "Fuerte"];
const ROMANO = ["", "I", "II", "III"];
const SUBIR_CADA = 8;

const $ = (s) => document.querySelector(s);
const guarda = (k, v) => { try { localStorage.setItem("aprieto." + k, JSON.stringify(v)); } catch {} };
const lee = (k, def) => { try { const v = localStorage.getItem("aprieto." + k); return v ? JSON.parse(v) : def; } catch { return def; } };

const est = {
  cartas: [],
  porId: new Map(),
  filtro: lee("filtro", { cats: Object.keys(CATS), niveles: [1, 2, 3] }),
  vistas: new Set(lee("vistas", [])),
  actual: null,
  revelada: false,
  modo: "libre",
  cita: null,
};

const el = {
  hueco: $("#hueco"), mazo: $("#mazo"), pista: $("#pista"),
  sig: $("#btn-sig"), paso: $("#btn-paso"), paseInfo: $("#pase-info"), compartir: $("#btn-compartir"),
  marcador: $("#marcador"), turno: $("#turno-nombre"), mCartas: $("#m-cartas"), mTiempo: $("#m-tiempo"), mNivel: $("#m-nivel"),
  aviso: $("#aviso"),
};

// ---------- Utilidades ----------
const svgPalo = (cat) => `<svg aria-hidden="true"><use href="#palo-${cat}"/></svg>`;
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
let avisoT;
function aviso(txt) {
  el.aviso.textContent = txt;
  el.aviso.classList.add("ver");
  clearTimeout(avisoT);
  avisoT = setTimeout(() => el.aviso.classList.remove("ver"), 2200);
}
const jugadores = () => est.cita ? est.cita.jugadores : ["Tú", "La otra persona"];

// ---------- Baraja ----------
function candidatas() {
  const f = est.filtro;
  let pool = est.cartas.filter((c) => f.cats.includes(c.cat) && f.niveles.includes(c.nivel));
  if (est.cita) {
    const n = est.cita.nivel;
    const delNivel = pool.filter((c) => c.nivel === n);
    if (delNivel.length) pool = delNivel;
    if (est.cita.forzada) {
      const forz = est.cartas.filter((c) => c.cat === est.cita.forzada && c.nivel <= Math.max(n, 1));
      if (forz.length) pool = forz;
    }
  }
  return pool;
}

function roba() {
  const pool = candidatas();
  if (!pool.length) return null;
  let libres = pool.filter((c) => !est.vistas.has(c.id) && c !== est.actual);
  if (!libres.length) {
    // Se acabó lo que había con estos filtros: se rebaraja en silencio.
    pool.forEach((c) => est.vistas.delete(c.id));
    libres = pool.filter((c) => c !== est.actual);
    if (!libres.length) libres = pool;
    aviso("Has visto todas las de este filtro. Rebarajo.");
  }
  const c = libres[Math.floor(Math.random() * libres.length)];
  est.vistas.add(c.id);
  guarda("vistas", [...est.vistas]);
  return c;
}

// ---------- Pintar la carta ----------
function claseLargo(t) { return t.length > 150 ? "muylargo" : t.length > 95 ? "largo" : ""; }

function htmlCarta(c) {
  const cat = CATS[c.cat];
  const ops = c.opciones
    ? `<div class="opciones">${c.opciones.map((o, i) => `<button type="button" data-voto="${i}"><i>${"AB"[i]}</i>${esc(o)}</button>`).join("")}</div>`
    : "";
  const esquina = (abajo) => `
    <div class="esquina${abajo ? " abajo" : ""}">
      ${abajo ? `<span class="etq" style="text-align:right"><span class="cat">${cat.nombre}</span><span class="nivel">Nivel ${NIVELES[c.nivel].toLowerCase()}</span></span>` : ""}
      <span class="indice"><span class="num">${ROMANO[c.nivel]}</span>${svgPalo(c.cat)}</span>
    </div>`;
  return `
    <div class="giro">
      <div class="dorso"><div class="placa"><img src="assets/logo.svg" alt=""></div><span class="lema">Aprieto</span></div>
      <div class="cara" data-cat="${c.cat}">
        ${esquina(false)}
        <div class="cuerpo">
          <p class="txt ${claseLargo(c.texto)}">${esc(c.texto)}</p>
          <p class="remate">${cat.remate}</p>
          ${ops}${c.opciones ? `<p class="remate votar">Toca una opción para votar a ciegas.</p>` : ""}
        </div>
        ${esquina(true)}
      </div>
    </div>`;
}

function etiquetaAccesible(c) {
  return `${CATS[c.cat].nombre}, nivel ${NIVELES[c.nivel].toLowerCase()}. ${c.texto}`;
}

function ponCarta(c, { revelada = false, animar = true } = {}) {
  el.hueco.innerHTML = "";
  est.actual = c;
  est.revelada = false;
  if (!c) {
    el.hueco.innerHTML = `<div class="agotado"><div><b>No hay cartas con estos filtros</b>Activa alguna categoría o nivel más.</div></div>`;
    el.mazo.classList.add("vacio");
    actualizaMandos();
    return;
  }
  el.mazo.classList.remove("vacio");
  const carta = document.createElement("div");
  carta.className = "carta" + (animar ? " entra" : "");
  carta.tabIndex = 0;
  carta.setAttribute("role", "button");
  carta.setAttribute("aria-label", "Carta boca abajo. Pulsa para darle la vuelta.");
  carta.innerHTML = htmlCarta(c);
  el.hueco.append(carta);
  carta.addEventListener("animationend", () => carta.classList.remove("entra"), { once: true });
  if (revelada) revela(true);
  actualizaMandos();
}

function revela(sinEspera = false) {
  const carta = el.hueco.querySelector(".carta");
  if (!carta || est.revelada) return;
  est.revelada = true;
  carta.classList.add("revelada");
  carta.setAttribute("aria-label", etiquetaAccesible(est.actual));
  if (sinEspera) carta.querySelector(".giro").style.transition = "none";
  requestAnimationFrame(() => carta.querySelector(".giro").style.transition = "");
  el.pista.classList.add("fuera");
  actualizaMandos();
}

function actualizaMandos() {
  const hay = !!est.actual;
  el.sig.disabled = !hay;
  el.paso.disabled = !hay;
  el.compartir.disabled = !hay || !est.revelada;
  el.sig.textContent = !hay ? "Sin cartas" : est.revelada ? "Siguiente" : "Dar la vuelta";
  if (est.cita) {
    const j = est.cita.turno;
    el.paseInfo.textContent = est.cita.pases[j] === 0 ? "gratis" : "con castigo";
  } else el.paseInfo.textContent = "";
}

// ---------- Avanzar ----------
let ocupado = false;
function despide(dir, luego) {
  const carta = el.hueco.querySelector(".carta");
  if (!carta) return luego();
  ocupado = true;
  const x = dir * (window.innerWidth * 0.75 + 200);
  carta.classList.add("sale");
  carta.style.transform = `translate(${x}px, 30px) rotate(${dir * 18}deg)`;
  setTimeout(() => { ocupado = false; luego(); }, 300);
}

function siguiente() {
  if (ocupado) return;
  if (!est.actual) return;
  if (!est.revelada) return revela();
  despide(1, () => {
    if (est.cita) {
      const c = est.cita;
      c.cartas++;
      c.forzada = null;
      c.turno = 1 - c.turno;
      pintaMarcador(true);
      if (c.cartas % SUBIR_CADA === 0 && c.nivel < 3) return preguntaNivel();
    }
    ponCarta(roba());
  });
}

function paso() {
  if (ocupado || !est.actual) return;
  if (est.cita) {
    const c = est.cita;
    const j = c.turno;
    c.pases[j]++;
    c.forzada = null;
    if (c.pases[j] > 1) {
      return despide(-1, () => castigo(j));
    }
    aviso(`${c.jugadores[j]} gasta su pase gratis.`);
    pintaMarcador();
  }
  despide(-1, () => ponCarta(roba()));
}

// ---------- Arrastrar para pasar ----------
function activaSwipe() {
  let x0 = 0, y0 = 0, t0 = 0, dx = 0, carta = null, arrastra = false;
  el.hueco.addEventListener("pointerdown", (e) => {
    carta = el.hueco.querySelector(".carta");
    if (!carta || ocupado || e.target.closest("button")) return;
    x0 = e.clientX; y0 = e.clientY; t0 = performance.now(); dx = 0; arrastra = false;
    carta.setPointerCapture(e.pointerId);
  });
  el.hueco.addEventListener("pointermove", (e) => {
    if (!carta || !carta.hasPointerCapture?.(e.pointerId)) return;
    dx = e.clientX - x0;
    const dy = e.clientY - y0;
    if (!arrastra && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) { arrastra = true; carta.classList.add("arrastrando"); }
    if (arrastra) carta.style.transform = `translateX(${dx}px) rotate(${dx / 22}deg)`;
  });
  const suelta = (e) => {
    if (!carta) return;
    const c = carta; carta = null;
    if (!arrastra) { // fue un toque
      if (e.type === "pointerup" && !e.target.closest("button")) revela();
      return;
    }
    c.classList.remove("arrastrando");
    const v = Math.abs(dx) / Math.max(1, performance.now() - t0);
    const lejos = Math.abs(dx) > Math.min(110, el.hueco.offsetWidth * 0.32) || v > 0.6;
    if (!lejos) { c.style.transform = ""; return; }
    if (dx < 0) paso();
    else if (est.revelada) siguiente();
    else { c.style.transform = ""; revela(); }
  };
  el.hueco.addEventListener("pointerup", suelta);
  el.hueco.addEventListener("pointercancel", suelta);
}

// ---------- Modo cita ----------
let relojT;
function empiezaCita(j1, j2) {
  est.cita = {
    jugadores: [j1 || "Jugador 1", j2 || "Jugador 2"],
    turno: 0, cartas: 0, nivel: 1, pases: [0, 0], forzada: null, inicio: Date.now(),
  };
  est.modo = "cita";
  document.body.classList.add("cita");
  el.marcador.hidden = false;
  marcaTab("cita");
  pintaMarcador(true);
  clearInterval(relojT);
  relojT = setInterval(pintaReloj, 1000);
  pintaReloj();
  ponCarta(roba());
}

function terminaCita() {
  const c = est.cita;
  if (!c) return;
  clearInterval(relojT);
  $("#resumen").innerHTML = `
    <div><dt>Cartas</dt><dd>${c.cartas}</dd></div>
    <div><dt>Tiempo</dt><dd>${minutos(Date.now() - c.inicio)}</dd></div>
    <div><dt>Pases</dt><dd>${c.pases[0] + c.pases[1]}</dd></div>`;
  $("#dlg-fin").showModal();
  $("#dlg-fin").addEventListener("close", () => {
    est.cita = null; est.modo = "libre";
    document.body.classList.remove("cita");
    el.marcador.hidden = true;
    marcaTab("libre");
    ponCarta(roba());
  }, { once: true });
}

const minutos = (ms) => { const s = Math.floor(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
function pintaReloj() { if (est.cita) el.mTiempo.textContent = minutos(Date.now() - est.cita.inicio); }
function pintaMarcador(cambio) {
  const c = est.cita; if (!c) return;
  el.turno.textContent = c.jugadores[c.turno];
  if (cambio) { el.turno.classList.remove("cambia"); void el.turno.offsetWidth; el.turno.classList.add("cambia"); }
  el.mCartas.textContent = c.cartas;
  el.mNivel.textContent = NIVELES[c.nivel];
  actualizaMandos();
}

function preguntaNivel() {
  const d = $("#dlg-nivel");
  $("#nivel-txt").textContent = `Lleváis ${est.cita.cartas} cartas. Si los dos queréis, pasáis a nivel ${NIVELES[est.cita.nivel + 1].toLowerCase()}.`;
  d.returnValue = "";
  d.showModal();
  d.addEventListener("close", () => {
    if (d.returnValue === "si") { est.cita.nivel++; aviso(`Nivel ${NIVELES[est.cita.nivel].toLowerCase()}. Vosotros lo habéis querido.`); pintaMarcador(); }
    ponCarta(roba());
  }, { once: true });
}

function castigo(j) {
  const c = est.cita;
  const otro = c.jugadores[1 - j];
  $("#castigo-quien").textContent = otro;
  const box = $("#chips-castigo");
  box.innerHTML = Object.entries(CATS).map(([k, v]) =>
    `<button class="chip" value="${k}">${svgPalo(k)}${v.nombre}</button>`).join("");
  const d = $("#dlg-castigo");
  d.returnValue = "";
  d.showModal();
  d.addEventListener("close", () => {
    if (CATS[d.returnValue]) { c.forzada = d.returnValue; aviso(`${otro} ha elegido: ${CATS[d.returnValue].nombre}.`); }
    pintaMarcador();
    ponCarta(roba());
  }, { once: true });
}

// ---------- Voto en secreto ----------
function votoSecreto(primero) {
  const c = est.actual; if (!c?.opciones) return;
  const [a, b] = est.cita ? [est.cita.jugadores[est.cita.turno], est.cita.jugadores[1 - est.cita.turno]] : jugadores();
  const d = $("#dlg-voto"), box = $("#voto-paso");
  const votos = [];
  const botones = () => `<div class="ops">${c.opciones.map((o, i) => `<button class="btn sec" data-o="${i}">${"AB"[i]} · ${esc(o)}</button>`).join("")}</div>`;
  const paso1 = () => {
    box.innerHTML = `<p>${esc(a)}, elige sin que mire.</p><span class="grande-nombre">${esc(a)}</span>${botones()}`;
    if (primero != null) { votos.push(primero); return paso2(); }
  };
  const paso2 = () => {
    box.innerHTML = `<p>Ahora pásale el móvil a</p><span class="grande-nombre">${esc(b)}</span><button class="btn pri" data-listo>Ya lo tengo yo</button>`;
  };
  const paso3 = () => { box.innerHTML = `<p>${esc(b)}, tu voto. Nadie mira.</p><span class="grande-nombre">${esc(b)}</span>${botones()}`; };
  const revela = () => {
    const igual = votos[0] === votos[1];
    box.innerHTML = `
      <span class="veredicto">${igual ? "Coincidís." : "¿En serio?"}</span>
      <div class="revela">
        <div><span>${esc(a)}</span><b>${esc(c.opciones[votos[0]])}</b></div>
        <div><span>${esc(b)}</span><b>${esc(c.opciones[votos[1]])}</b></div>
      </div>
      <p>${igual ? "Ahora defended por qué. Puede que no sea por lo mismo." : "Toca defenderse. Empieza quien tenga menos razón."}</p>
      <button class="btn pri" data-cerrar>A discutir</button>`;
  };
  box.onclick = (e) => {
    const o = e.target.closest("[data-o]");
    if (o) { votos.push(+o.dataset.o); return votos.length === 1 ? paso2() : revela(); }
    if (e.target.closest("[data-listo]")) return paso3();
    if (e.target.closest("[data-cerrar]")) d.close();
  };
  paso1();
  if (primero == null || votos.length) d.showModal();
}
// En modo libre, pulsar una opción no hace votar: abre el voto empezando por quien la pulsa.
el.hueco.addEventListener("click", (e) => {
  const b = e.target.closest("[data-voto]");
  if (!b || !est.revelada) return;
  e.stopPropagation();
  votoSecreto(null);
});

// ---------- Filtros ----------
function pintaFiltros() {
  const f = est.filtro;
  $("#chips-cat").innerHTML = Object.entries(CATS).map(([k, v]) =>
    `<button type="button" class="chip" data-cat="${k}" aria-pressed="${f.cats.includes(k)}">${svgPalo(k)}${v.nombre}</button>`).join("");
  $("#chips-nivel").innerHTML = [1, 2, 3].map((n) =>
    `<button type="button" class="chip" data-nivel="${n}" aria-pressed="${f.niveles.includes(n)}">${NIVELES[n]}</button>`).join("");
  const n = est.cartas.filter((c) => f.cats.includes(c.cat) && f.niveles.includes(c.nivel)).length;
  $("#filtro-cuenta").textContent = n === 1 ? "Sale 1 carta." : `Salen ${n} cartas de ${est.cartas.length}.`;
  $("#filtro-activo").hidden = f.cats.length === 6 && f.niveles.length === 3;
}
$("#dlg-filtros").addEventListener("click", (e) => {
  const b = e.target.closest(".chip"); if (!b) return;
  const f = est.filtro;
  const alterna = (arr, v) => arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];
  if (b.dataset.cat) f.cats = alterna(f.cats, b.dataset.cat);
  if (b.dataset.nivel) f.niveles = alterna(f.niveles, +b.dataset.nivel);
  guarda("filtro", f);
  pintaFiltros();
});
$("#btn-filtros").addEventListener("click", () => { pintaFiltros(); $("#dlg-filtros").showModal(); });
$("#dlg-filtros").addEventListener("close", () => {
  const a = est.actual;
  const vale = a && est.filtro.cats.includes(a.cat) && est.filtro.niveles.includes(a.nivel);
  if (!vale) ponCarta(roba());
});
$("#btn-reset-vistas").addEventListener("click", () => {
  est.vistas.clear(); guarda("vistas", []); aviso("Listo. Todas las cartas vuelven al mazo.");
});

// ---------- Pestañas de modo ----------
function marcaTab(m) {
  $("#tab-libre").setAttribute("aria-selected", m === "libre");
  $("#tab-cita").setAttribute("aria-selected", m === "cita");
}
$("#tab-cita").addEventListener("click", () => { if (!est.cita) $("#dlg-cita").showModal(); });
$("#tab-libre").addEventListener("click", () => { if (est.cita) terminaCita(); });
$("#dlg-cita").addEventListener("close", () => {
  const d = $("#dlg-cita");
  if (d.returnValue !== "empezar") return;
  const fd = new FormData($("#form-cita"));
  empiezaCita(fd.get("j1").trim(), fd.get("j2").trim());
});
$("#btn-terminar").addEventListener("click", terminaCita);

// ---------- Tema ----------
$("#btn-tema").addEventListener("click", () => {
  const actual = document.documentElement.dataset.theme
    || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  const nuevo = actual === "light" ? "dark" : "light";
  document.documentElement.dataset.theme = nuevo;
  try { localStorage.setItem("aprieto.tema", nuevo); } catch {}
});

// ---------- Compartir ----------
el.compartir.addEventListener("click", async () => {
  const c = est.actual; if (!c) return;
  const url = `${location.origin}${location.pathname}#c=${c.id}`;
  const datos = { title: "Aprieto", text: `${c.texto}\n\nElige y explica por qué.`, url };
  try {
    if (navigator.share) await navigator.share(datos);
    else { await navigator.clipboard.writeText(`${datos.text}\n${url}`); aviso("Enlace copiado."); }
  } catch {}
});

// ---------- Mandos y teclado ----------
el.sig.addEventListener("click", siguiente);
el.paso.addEventListener("click", paso);
document.addEventListener("keydown", (e) => {
  if (document.querySelector("dialog[open]") || e.target.matches("input")) return;
  if (e.key === "ArrowRight") { e.preventDefault(); siguiente(); }
  else if (e.key === "ArrowLeft") { e.preventDefault(); paso(); }
  else if ((e.key === " " || e.key === "Enter") && e.target.closest(".carta")) { e.preventDefault(); est.revelada ? siguiente() : revela(); }
});

// ---------- Escenario cuadrado ----------
// El juego está pensado para una pantalla cuadrada: el escenario mide 800 × 800
// y se escala para llenar el lado corto. En un móvil en vertical se usa la maqueta fluida.
const cuadrado = matchMedia("(min-aspect-ratio: 3/4)");
function escala() {
  const s = Math.min(innerWidth, innerHeight) / 800;
  document.documentElement.style.setProperty("--s", s.toFixed(4));
  document.body.classList.toggle("cuadrado", cuadrado.matches);
}
addEventListener("resize", escala);
cuadrado.addEventListener("change", escala);
escala();

// ---------- Arranque ----------
async function arranca() {
  const r = await fetch("data/cards.json");
  const datos = await r.json();
  est.cartas = datos.cartas;
  est.cartas.forEach((c) => est.porId.set(c.id, c));
  activaSwipe();
  const id = new URLSearchParams(location.hash.slice(1)).get("c");
  if (id && est.porId.has(id)) { ponCarta(est.porId.get(id), { revelada: true, animar: false }); history.replaceState(null, "", location.pathname); }
  else ponCarta(roba(), { animar: true });
}
arranca().catch(() => {
  el.hueco.innerHTML = `<div class="agotado"><div><b>No se han podido cargar las cartas</b>Recarga la página cuando tengas conexión.</div></div>`;
});

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
