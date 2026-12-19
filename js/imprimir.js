const NOMBRE = { dilema: "Dilema", prefieres: "¿Qué prefieres?", loca: "Situación loca", confiesa: "Confiesa", sobreti: "Sobre ti", reto: "Mini reto" };
const NIVEL = ["", "suave", "medio", "fuerte"], ROMANO = ["", "I", "II", "III"];
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const largo = (t) => t.length > 150 ? "muylargo" : t.length > 95 ? "largo" : "";
let filtro = { cats: Object.keys(NOMBRE), niveles: [1, 2, 3] };
try { filtro = JSON.parse(localStorage.getItem("aprieto.filtro")) || filtro; } catch {}

const cara = (c) => `
  <div class="c" style="--palo:var(--${c.cat})">
    <div class="esq"><span class="ind"><span class="num">${ROMANO[c.nivel]}</span><svg><use href="#palo-${c.cat}"/></svg></span></div>
    <div class="cuerpo"><p class="txt ${largo(c.texto)}">${esc(c.texto)}</p>
      ${c.opciones ? `<div class="ops">${c.opciones.map((o, i) => `<span>${"AB"[i]} · ${esc(o)}</span>`).join("")}</div>` : ""}</div>
    <div class="esq ab"><span class="etq"><b>${NOMBRE[c.cat]}</b><span>Nivel ${NIVEL[c.nivel]}</span></span><span class="ind"><span class="num">${ROMANO[c.nivel]}</span><svg><use href="#palo-${c.cat}"/></svg></span></div>
  </div>`;
const dorso = () => `<div class="d"><div class="placa"><img src="assets/logo.svg" alt=""></div><span class="lema">Aprieto</span></div>`;

let cartas = [];
function pinta() {
  const todas = document.querySelector('input[name="que"]:checked').value === "todas";
  const lista = todas ? cartas : cartas.filter((c) => filtro.cats.includes(c.cat) && filtro.niveles.includes(c.nivel));
  const conDorsos = document.getElementById("dorsos").checked;
  let html = "";
  for (let i = 0; i < lista.length; i += 9) {
    const grupo = lista.slice(i, i + 9);
    html += `<section class="hoja">${grupo.map(cara).join("")}</section>`;
    if (conDorsos) html += `<section class="hoja">${grupo.map(dorso).join("")}</section>`;
  }
  document.getElementById("hojas").innerHTML = html;
  const folios = Math.ceil(lista.length / 9) * (conDorsos ? 2 : 1);
  document.getElementById("cuenta").textContent = `${lista.length} cartas en ${folios} ${folios === 1 ? "folio" : "folios"}.`;
}
document.querySelectorAll("input").forEach((i) => i.addEventListener("change", pinta));
document.getElementById("imprimir").addEventListener("click", () => window.print());
fetch("data/cards.json").then((r) => r.json()).then((d) => { cartas = d.cartas; pinta(); });
