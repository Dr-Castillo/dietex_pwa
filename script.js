/******************************************
 * Datos iniciales y almacenamiento local
 ******************************************/

// Datos iniciales de ejemplo
let datosApp = {
    pacientes: [
        { nombre: "Juan", edad: 65, peso: 70 },
        { nombre: "María", edad: 72, peso: 60 }
    ],
    alimentos: [
        { nombre: "Pollo", proteinas: 20, carbohidratos: 0, lipidos: 2 },
        { nombre: "Arroz", proteinas: 2, carbohidratos: 28, lipidos: 0.5 }
    ],
    formulas: [
        { nombre: "Ejemplo", formula: "calorias = proteinas*4 + carbohidratos*4 + lipidos*9" }
    ]
};

// Guardar datos en localStorage para uso offline
function guardarLocal() {
    localStorage.setItem("datosApp", JSON.stringify(datosApp));
}

// Cargar datos de localStorage
function cargarLocal() {
    let datos = localStorage.getItem("datosApp");
    if(datos) {
        datosApp = JSON.parse(datos);
    }
}

// Llamar al cargar la app
cargarLocal();


/******************************************
 * Funciones de pestañas
 ******************************************/

// Función para cambiar de pestaña
function showTab(tabName) {
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => tab.style.display = 'none');
    document.getElementById(tabName).style.display = 'block';
}

// Mostrar la primera pestaña al cargar
showTab('pacientes');


/******************************************
 * Funciones de ejemplo de cálculo
 ******************************************/

function calcularEjemplo() {
    let proteinas = 20;
    let carbohidratos = 50;
    let lipidos = 10;
    let calorias = (proteinas*4) + (carbohidratos*4) + (lipidos*9);
    document.getElementById('resultado').innerText = "Ejemplo: " + calorias + " kcal";
}


/******************************************
 * Funciones de sincronización con Google Drive
 ******************************************/

// Nota: para que funcionen necesitas registrar la app en Google Cloud y obtener Client ID
// Estas funciones son plantillas listas para conectar con Drive API

function guardarDrive() {
    // Convertir datos a JSON
    const datosJSON = JSON.stringify(datosApp, null, 2);
    
    // Aquí iría la función para subir datosJSON a tu Google Drive
    alert("Guardar en Drive aún no configurado.\nDatos listos para subir:\n" + datosJSON);
}

function cargarDrive() {
    // Aquí iría la función para descargar el JSON desde Drive y actualizar datosApp
    alert("Cargar desde Drive aún no configurado.\nEsta función actualizará los datos desde Drive.");
}


/******************************************
 * Guardar cambios automáticamente en localStorage
 ******************************************/

// Cada vez que se cambien datos importantes, llama a guardarLocal()
// Por ejemplo, después de agregar un paciente o alimento
