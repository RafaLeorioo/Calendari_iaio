// 1. CONFIGURACIÓN DE FECHAS
// Hoy: miércoles 9 de diciembre de 2026 -> El calendario entra en vigor el 1 de enero de 2027
const FECHA_HOY_ISO = "2026-12-09";
const ANIO_VIGENCIA = 2027;

const COLORES = {
  Amparo: "#ff2a5f",
  Vicen: "#1d6eff",
  Ana: "#00b87c",
  Raquel: "#ff9900",
  Jose: "#8b3dff",
  Vane: "#00a8cc",
  Festivo: "#64748b",
  SinAsignar: "#cbd5e1"
};

// Orden cíclico de fines de semana (Sábado + Domingo la misma persona):
// Amparo -> Vicen -> Ana -> Raquel -> Jose -> Vane
const ORDEN_FINDES = ["Amparo", "Vicen", "Ana", "Raquel", "Jose", "Vane"];

/**
 * 2. PATRÓN DE ENTRE SEMANA (LUNES A VIERNES DE LOS 2 MESES DE TU MADRE)
 * Se repite en bucle de enero a diciembre de 2027.
 */
const PATRON_LABORABLES = [
  // --- HOJA 1 (20 días laborables) ---
  ["Amparo", "Ana", "Vane", "Vicen"],
  ["Amparo", "Ana", "Vane", "Raquel"],
  ["Ana", "Amparo", "Amparo", "Raquel"],
  ["Amparo", "Ana", "Vane", "Jose"],
  ["Amparo", "Ana", "Vane", "Jose"],

  ["Ana", "Amparo", "Vane", "Raquel"],
  ["Ana", "Amparo", "Vane", "Jose"],
  ["Ana", "Amparo", "Amparo", "Vicen"],
  ["Ana", "Amparo", "Vane", "Jose"],
  ["Ana", "Amparo", "Vane", "Vicen"],

  ["Amparo", "Ana", "Vane", "Jose"],
  ["Amparo", "Ana", "Vane", "Vicen"],
  ["Amparo", "Ana", "Amparo", "Raquel"],
  ["Amparo", "Ana", "Vane", "Vicen"],
  ["Amparo", "Ana", "Vane", "Raquel"],

  ["Ana", "Amparo", "Vane", "Vicen"],
  ["Ana", "Amparo", "Vane", "Jose"],
  ["Ana", "Amparo", "Amparo", "Raquel"],
  ["Ana", "Amparo", "Vane", "Jose"],
  ["Ana", "Amparo", "Vane", "Raquel"],

  // --- HOJA 2 (22 días laborables) ---
  ["Amparo", "Ana", "Vane", "Jose"],
  ["Amparo", "Ana", "Vane", "Vicen"],
  ["Amparo", "Ana", "Ana", "Raquel"],
  ["Amparo", "Ana", "Vane", "Vicen"],
  ["Amparo", "Ana", "Vane", "Raquel"],

  ["Ana", "Amparo", "Vane", "Vicen"],
  ["Ana", "Amparo", "Vane", "Raquel"],
  ["Ana", "Amparo", "Amparo", "Jose"],
  ["Ana", "Amparo", "Vane", "Raquel"],
  ["Ana", "Amparo", "Vane", "Jose"],

  ["Amparo", "Ana", "Vane", "Raquel"],
  ["Amparo", "Ana", "Vane", "Vicen"],
  ["Amparo", "Ana", "Ana", "Jose"],
  ["Festivo", "Festivo", "Festivo", "Festivo"],
  ["Amparo", "Ana", "Vane", "Vicen"],

  ["Ana", "Amparo", "Vane", "Raquel"],
  ["Ana", "Amparo", "Vane", "Vicen"],
  ["Ana", "Amparo", "Amparo", "Jose"],
  ["Ana", "Amparo", "Vane", "Vicen"],
  ["Ana", "Amparo", "Vane", "Jose"],

  ["Amparo", "Ana", "Vane", "Vicen"],
  ["Amparo", "Ana", "Vane", "Vicen"]
];

// 3. GENERAR DATOS DE DICIEMBRE 2026 + ENERO A DICIEMBRE 2027
function generarCalendarioCompleto() {
  const mapa = {};

  // Diciembre 2026 (previo a enero 2027)
  for (let dia = 1; dia <= 31; dia++) {
    const fechaDic = new Date(2026, 11, dia);
    const iso = aFechaISO(fechaDic);
    const diaSemana = fechaDic.getDay();
    mapa[iso] = {
      pendienteInicio: true,
      esFinde: diaSemana === 6 || diaSemana === 0,
      tramos: ["SinAsignar", "SinAsignar", "SinAsignar", "SinAsignar"]
    };
  }

  // Todo el año 2027
  const inicio2027 = new Date(ANIO_VIGENCIA, 0, 1);
  const fin2027 = new Date(ANIO_VIGENCIA, 11, 31);

  let idxLaborable = 0;
  let numFinde = 0;

  for (let d = new Date(inicio2027); d <= fin2027; d.setDate(d.getDate() + 1)) {
    const iso = aFechaISO(d);
    const diaSemana = d.getDay(); // 6 = Sábado, 0 = Domingo

    if (diaSemana === 6 || diaSemana === 0) {
      const responsableFinde = ORDEN_FINDES[numFinde % ORDEN_FINDES.length];

      mapa[iso] = {
        pendienteInicio: false,
        esFinde: true,
        responsableFinde,
        tramos: [
          responsableFinde,
          responsableFinde,
          responsableFinde,
          responsableFinde
        ]
      };

      if (diaSemana === 0) {
        numFinde++;
      }
    } else {
      const plantilla = PATRON_LABORABLES[idxLaborable % PATRON_LABORABLES.length];
      mapa[iso] = {
        pendienteInicio: false,
        esFinde: false,
        tramos: [...plantilla]
      };
      idxLaborable++;
    }
  }

  return mapa;
}

function aFechaISO(fecha) {
  const y = fecha.getFullYear();
  const m = String(fecha.getMonth() + 1).padStart(2, "0");
  const d = String(fecha.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function etiquetaCorta(nombre) {
  return nombre === "SinAsignar" ? "—" : nombre;
}

// 4. MESES NAVEGABLES (DICIEMBRE 2026 + ENERO A DICIEMBRE 2027)
const MESES_DISPONIBLES = [
  { anio: 2026, mes: 11 },
  ...Array.from({ length: 12 }, (_, mes) => ({ anio: 2027, mes }))
];

const datosCalendario = generarCalendarioCompleto();
let indiceMes = 0; // Abre en Diciembre 2026 con el día 9 resaltado

const gridCalendario = document.getElementById("gridCalendario");
const tituloMes = document.getElementById("tituloMes");

// 5. RENDERIZAR ÚNICAMENTE EL CALENDARIO
function pintarCalendario() {
  gridCalendario.innerHTML = "";

  const { anio, mes } = MESES_DISPONIBLES[indiceMes];
  const primero = new Date(anio, mes, 1);
  const ultimo = new Date(anio, mes + 1, 0);

  tituloMes.textContent = primero.toLocaleDateString("es-ES", {
    month: "long",
    year: "numeric"
  });

  let huecos = primero.getDay() - 1;
  if (huecos < 0) huecos = 6;

  for (let i = 0; i < huecos; i++) {
    const vacia = document.createElement("div");
    vacia.className = "dia-celda vacia";
    gridCalendario.appendChild(vacia);
  }

  for (let dia = 1; dia <= ultimo.getDate(); dia++) {
    const fechaObj = new Date(anio, mes, dia);
    const iso = aFechaISO(fechaObj);
    const info = datosCalendario[iso];
    const esHoy = iso === FECHA_HOY_ISO;

    const celda = document.createElement("div");
    celda.className = "dia-celda";

    if (info.esFinde && !info.pendienteInicio) celda.classList.add("finde");
    if (esHoy) celda.classList.add("es-hoy");

    const numero = document.createElement("span");
    numero.className = "dia-numero";
    numero.textContent = dia;
    celda.appendChild(numero);

    if (info.pendienteInicio) {
      const bloquePrevio = document.createElement("div");
      bloquePrevio.className = "columnas-verticales";
      info.tramos.forEach(() => {
        const barra = document.createElement("span");
        barra.className = "franja-barra";
        barra.style.backgroundColor = "#e2e8f0";
        barra.style.color = "#64748b";
        barra.style.textShadow = "none";
        barra.textContent = "—";
        bloquePrevio.appendChild(barra);
      });
      celda.appendChild(bloquePrevio);
    } else if (info.esFinde) {
      const tag = document.createElement("span");
      tag.className = "finde-rotacion-tag";
      tag.style.backgroundColor = COLORES[info.responsableFinde] || "#92400e";
      tag.textContent = info.responsableFinde;
      celda.appendChild(tag);
    } else {
      const bloqueVertical = document.createElement("div");
      bloqueVertical.className = "columnas-verticales";

      info.tramos.forEach((persona) => {
        const barra = document.createElement("span");
        barra.className = "franja-barra";
        barra.style.backgroundColor = COLORES[persona] || "#cbd5e1";
        barra.textContent = etiquetaCorta(persona);
        bloqueVertical.appendChild(barra);
      });

      celda.appendChild(bloqueVertical);
    }

    gridCalendario.appendChild(celda);
  }
}

// 6. NAVEGACIÓN DE MESES Y BOTÓN HOY
document.getElementById("prevMes").addEventListener("click", () => {
  if (indiceMes > 0) {
    indiceMes--;
    pintarCalendario();
  }
});

document.getElementById("nextMes").addEventListener("click", () => {
  if (indiceMes < MESES_DISPONIBLES.length - 1) {
    indiceMes++;
    pintarCalendario();
  }
});

document.getElementById("btnHoy").addEventListener("click", () => {
  indiceMes = 0; // Diciembre 2026 (9 de diciembre resaltado)
  pintarCalendario();
});

// Arranque
pintarCalendario();