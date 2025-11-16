/* ============================
   Navegación entre pestañas
   ============================ */

function showTab(tabId) {
  // Ocultar todas las pestañas
  document.querySelectorAll(".tab").forEach(tab => {
    tab.style.display = "none";
  });

  // Quitar "active" de todos los botones
  document.querySelectorAll(".bottom-bar button").forEach(btn => {
    btn.classList.remove("active");
  });

  // Mostrar pestaña seleccionada
  document.getElementById(tabId).style.display = "block";

  // Activar botón correspondiente
  document.getElementById("btn-" + tabId).classList.add("active");
}

// Mostrar la pestaña por defecto al cargar
document.addEventListener("DOMContentLoaded", () => {
  showTab("pacientes");
});


/* ============================
   Sincronización con Google Drive
   (listo para completar más tarde)
   ============================ */

// Guardar los datos locales en Drive
function guardarDrive() {
  alert("Función de guardar en Drive aún no está activa.");
}

// Cargar datos desde Drive
function cargarDrive() {
  alert("Función de cargar desde Drive aún no está activa.");
}


/* ============================
   Cálculo nutricional de prueba
   ============================ */

function calcularEjemplo() {
  let resultado = 50 * 2; // solo para demostrar que funciona
  document.getElementById("resultado").innerText = 
    "Cálculo de ejemplo: " + resultado;
}


/* ============================
   Base de datos inicial del TCA
   (a rellenar cuando me digas)
   ============================ */

const TCA = [
  // Ejemplo inicial
  {
    nombre: "Manzana",
    kcal: 52,
    proteinas: 0.3,
    glucidos: 14,
    lipidos: 0.2
  }
];

// Mostrar alimentos TCA en su pestaña (pronto)
function cargarTCA() {
  let contenedor = document.getElementById("lista-tca");
  if (!contenedor) return;

  contenedor.innerHTML = "";

  TCA.forEach(alimento => {
    let item = document.createElement("div");
    item.className = "tca-item";
    item.innerHTML = `
      <strong>${alimento.nombre}</strong><br>
      ${alimento.kcal} kcal — 
      P: ${alimento.proteinas}g — 
      HC: ${alimento.glucidos}g — 
      L: ${alimento.lipidos}g
      <hr>
    `;
    contenedor.appendChild(item);
  });
}

