const DEMO_DATA_URL = "/demo-dbf/admisionDemoData.ts";
const DEMO_PROCESO_ID = 9001;

let demoDataCache = null;

const parseExportedArray = (source, exportName) => {
  const pattern = new RegExp(`export\\s+const\\s+${exportName}\\s*=\\s*([\\s\\S]*?\\n\\])\\s+as\\s+const;`);
  const match = source.match(pattern);
  if (!match?.[1]) throw new Error(`No se encontró ${exportName} en ${DEMO_DATA_URL}`);
  return JSON.parse(match[1]);
};

const cargarAdmisionDemoData = async () => {
  if (demoDataCache) return demoDataCache;

  const response = await fetch(DEMO_DATA_URL);
  if (!response.ok) throw new Error("No se pudo cargar la fuente local demo desde public/demo-dbf/.");

  const source = await response.text();
  const carrerasRaw = parseExportedArray(source, "carrerasDemo");
  const postulantesRaw = parseExportedArray(source, "postulantesDemo");

  const carreras = carrerasRaw.map((c) => ({
    id: c.id,
    nombre: c.carrera,
    facultadNombre: c.facultad,
    facultad: c.facultad,
    vacantes: Number(c.vacantes || 0),
  }));

  const carreraByNombre = new Map(carreras.map((c) => [String(c.nombre).toUpperCase(), c]));

  const resultados = postulantesRaw.map((p, index) => {
    const carrera = carreraByNombre.get(String(p.carrera).toUpperCase());
    const condicion = String(p.condicion || "").toUpperCase();
    const puntaje = Number(p.puntaje || 0);
    const correctas = Math.max(0, Math.round(puntaje / 20));
    const incorrectas = Math.max(0, 100 - correctas - 5);
    const blancas = Math.max(0, 100 - correctas - incorrectas);

    return {
      codigo: p.dni,
      litocodigo: `DEMO-${String(index + 1).padStart(4, "0")}`,
      nombreCompleto: p.nombre,
      nombre: p.nombre,
      carreraId: carrera?.id ?? 0,
      carrera: p.carrera,
      carreraNombre: p.carrera,
      facultad: p.facultad,
      correctas,
      incorrectas,
      blancas,
      puntaje,
      sec: p.sec,
      merito: p.merito,
      estado: condicion === "INGRESO" ? "INGRESANTE" : "NO INGRESANTE",
      condicion: p.condicion,
      observacion: "Fuente demo: public/demo-dbf/admisionDemoData.ts",
    };
  });

  const ingresantes = resultados.filter((r) => String(r.condicion).toUpperCase() === "INGRESO").length;
  const puntajes = resultados.map((r) => Number(r.puntaje || 0));

  demoDataCache = {
    carreras,
    vacantes: carreras.map((c) => ({ id: c.id, procesoId: DEMO_PROCESO_ID, carreraId: c.id, carreraNombre: c.nombre, vacantes: c.vacantes })),
    resultados,
    estadisticas: {
      totalPostulantes: resultados.length,
      ingresantes,
      noIngresantes: resultados.length - ingresantes,
      observados: 0,
      promedioPuntaje: Number((puntajes.reduce((sum, p) => sum + p, 0) / Math.max(1, puntajes.length)).toFixed(3)),
      puntajeMaximo: Math.max(...puntajes),
      totalVacantes: carreras.reduce((sum, c) => sum + Number(c.vacantes || 0), 0),
      fuente: "public/demo-dbf/admisionDemoData.ts",
    },
  };

  return demoDataCache;
};

export const demoProcesos = [
  { id: DEMO_PROCESO_ID, nombre: "Admisión Demo CEPU 2023-I", modalidad: "CEPU", periodo: "2023-I", estado: "Activo", descripcion: "Proceso demo generado desde public/demo-dbf/." },
];

export const demoPuntajes = [
  { id: 1, puntajeCorrecta: 20, puntajeIncorrecta: -1.125, puntajeBlanco: 0 },
];

export const demoDbfFiles = [
  { key: "identifi", filename: "IDENTIFI.DBF", description: "Postulantes identificados para el proceso demo.", url: "/demo-dbf/IDENTIFI.DBF" },
  { key: "respuest", filename: "RESPUEST.DBF", description: "Respuestas OMR demo usadas como fuente local.", url: "/demo-dbf/RESPUEST.DBF" },
  { key: "claves", filename: "CLAVES.DBF", description: "Claves demo usadas para simular el procesamiento.", url: "/demo-dbf/CLAVES.DBF" },
];

export const getDemoCarreras = async () => (await cargarAdmisionDemoData()).carreras;

export const getDemoVacantes = async () => (await cargarAdmisionDemoData()).vacantes;

export const getDemoResultados = async () => (await cargarAdmisionDemoData()).resultados;

export const getDemoEstadisticas = async () => (await cargarAdmisionDemoData()).estadisticas;

export const getDemoAuditoria = () => [
  { fecha: "2026-01-10 09:15", usuario: "admisión@demo.com", accion: "LOGIN_DEMO", detalle: "Ingreso al portafolio demo" },
  { fecha: "2026-01-10 09:20", usuario: "admisión@demo.com", accion: "FUENTE_LOCAL", detalle: "Datos cargados desde public/demo-dbf/" },
  { fecha: "2026-01-10 09:25", usuario: "admisión@demo.com", accion: "PROCESAMIENTO", detalle: "Ranking, ingresantes y vacantes derivados de admisionDemoData.ts" },
];

export const getDemoProcesos = () => {
  const creados = JSON.parse(localStorage.getItem("demo_procesos") || "[]");
  return [...demoProcesos, ...creados];
};

export const saveDemoProceso = (payload) => {
  const creados = JSON.parse(localStorage.getItem("demo_procesos") || "[]");
  const nuevo = { id: Date.now(), estado: "Activo", ...payload };
  localStorage.setItem("demo_procesos", JSON.stringify([...creados, nuevo]));
  return nuevo;
};

export const getDemoDetalleAlumno = async (codigo) => {
  const resultados = await getDemoResultados();
  return resultados.find((r) => String(r.codigo) === String(codigo)) || null;
};

