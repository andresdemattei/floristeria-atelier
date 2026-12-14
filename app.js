const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
$(".burger").onclick = () =>
  $(".burger").setAttribute("aria-expanded", $("nav").classList.toggle("show"));
$("nav").onclick = () => {
  $("nav").classList.remove("show");
  $(".burger").setAttribute("aria-expanded", false);
};
all("dialog").forEach((d) => {
  d.addEventListener("click", (e) => {
    if (
      e.target.closest(".close") ||
      (e.target === d && e.clientX < d.getBoundingClientRect().left)
    )
      d.close();
  });
});
async function copyNote(el, btn) {
  try {
    await navigator.clipboard.writeText(el.value);
    btn.textContent = "Mensaje copiado";
  } catch {
    el.focus();
    el.select();
    btn.textContent = "Copiá el texto seleccionado";
  }
}
$("#petals").innerHTML = Array.from(
  { length: 14 },
  (_, i) =>
    `<ellipse cx="100" cy="67" rx="7.5" ry="23" transform="rotate(${(i * 360) / 14} 100 100)"/>`,
).join("");
const pieces = [
  ["Ramo pastel", "07", 0],
  ["Flower bag XL", "03", 1],
  ["Flores y aromas", "02", 2],
  ["Oso floral", "01", 1],
];
$(".gallery").innerHTML = pieces
  .map(
    ([title, img, type]) =>
      `<article><div class="zoom"><img loading="lazy" src="assets/laf${img}.jpg" alt="${title}"></div><h3>${title}</h3><button class="open" data-type="${type}" data-name="${title}">Consultar diseño</button></article>`,
  )
  .join("");
const form = $("form"),
  msg = $("#message"),
  fecha = form.elements.fecha;
const now = new Date();
fecha.min = new Date(now - now.getTimezoneOffset() * 60000)
  .toISOString()
  .slice(0, 10);
function edit() {
  form.hidden = false;
  msg.hidden = true;
}
all(".open").forEach(
  (b) =>
    (b.onclick = () => {
      edit();
      form.elements.tipo.selectedIndex = Number(b.dataset.type || 0);
      form.elements.notas.value = b.dataset.name
        ? "Referencia: " + b.dataset.name + ". "
        : "";
      $("dialog").showModal();
    }),
);
form.onsubmit = (e) => {
  e.preventDefault();
  const a = Object.fromEntries(new FormData(form));
  form.hidden = true;
  msg.hidden = false;
  $(".copy").textContent = "Copiar mensaje";
  $("#message textarea").value = [
    "¡Hola, La Floristería! Quisiera consultar por: " + a.tipo + ".",
    a.fecha ? "Fecha: " + a.fecha.split("-").reverse().join("/") : "",
    "Colores: " + a.color + ".",
    a.notas,
    "¿Me cuentan disponibilidad y precio?",
  ]
    .filter(Boolean)
    .join("\n");
};
$(".back").onclick = edit;
$(".copy").onclick = (e) => copyNote($("#message textarea"), e.currentTarget);
