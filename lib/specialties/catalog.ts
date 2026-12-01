// Generado con scripts/generar-temarios.py a partir del Excel de Silvia
// (69 temarios, 4.755 temas). No editar a mano: cambiar el script y volver
// a generarlo.

export type SpecialtyGroupId =
  | "eso-bachillerato"
  | "idiomas"
  | "lenguas-comunidad"
  | "artes-ef"
  | "orientacion"
  | "fp-administracion"
  | "fp-agraria"
  | "fp-artes-graficas"
  | "fp-comercio"
  | "fp-edificacion"
  | "fp-electricidad"
  | "fp-energia"
  | "fp-fabricacion"
  | "fp-hosteleria"
  | "fp-imagen-personal"
  | "fp-imagen-sonido"
  | "fp-alimentarias"
  | "fp-informatica"
  | "fp-madera"
  | "fp-maritimo"
  | "fp-quimica"
  | "fp-sanidad"
  | "fp-socioculturales"
  | "fp-textil"
  | "fp-vehiculos"
  | "fp-vidrio"
  | "fp-comun";

export type SpecialtyGroup = { id: SpecialtyGroupId; label: string };

export type CatalogSpecialty = {
  name: string;
  group: SpecialtyGroupId;
  /** Lengua propia: solo para quien se presenta en esta comunidad (slug). */
  community?: string;
  topics: number;
};

/** En el orden en que salen en la lista. */
export const SPECIALTY_GROUPS: SpecialtyGroup[] = [
  {
    "id": "eso-bachillerato",
    "label": "Asignaturas de ESO y Bachillerato"
  },
  {
    "id": "idiomas",
    "label": "Idiomas"
  },
  {
    "id": "lenguas-comunidad",
    "label": "Lenguas de cada comunidad"
  },
  {
    "id": "artes-ef",
    "label": "Artes y Educación Física"
  },
  {
    "id": "orientacion",
    "label": "Orientación"
  },
  {
    "id": "fp-administracion",
    "label": "FP · Administración y gestión"
  },
  {
    "id": "fp-agraria",
    "label": "FP · Agraria"
  },
  {
    "id": "fp-artes-graficas",
    "label": "FP · Artes gráficas"
  },
  {
    "id": "fp-comercio",
    "label": "FP · Comercio y marketing"
  },
  {
    "id": "fp-edificacion",
    "label": "FP · Edificación y obra civil"
  },
  {
    "id": "fp-electricidad",
    "label": "FP · Electricidad y electrónica"
  },
  {
    "id": "fp-energia",
    "label": "FP · Energía, instalación y mantenimiento"
  },
  {
    "id": "fp-fabricacion",
    "label": "FP · Fabricación mecánica"
  },
  {
    "id": "fp-hosteleria",
    "label": "FP · Hostelería y turismo"
  },
  {
    "id": "fp-imagen-personal",
    "label": "FP · Imagen personal"
  },
  {
    "id": "fp-imagen-sonido",
    "label": "FP · Imagen y sonido"
  },
  {
    "id": "fp-alimentarias",
    "label": "FP · Industrias alimentarias"
  },
  {
    "id": "fp-informatica",
    "label": "FP · Informática y comunicaciones"
  },
  {
    "id": "fp-madera",
    "label": "FP · Madera y mueble"
  },
  {
    "id": "fp-maritimo",
    "label": "FP · Marítimo-pesquera"
  },
  {
    "id": "fp-quimica",
    "label": "FP · Química"
  },
  {
    "id": "fp-sanidad",
    "label": "FP · Sanidad"
  },
  {
    "id": "fp-socioculturales",
    "label": "FP · Servicios socioculturales y a la comunidad"
  },
  {
    "id": "fp-textil",
    "label": "FP · Textil, confección y piel"
  },
  {
    "id": "fp-vehiculos",
    "label": "FP · Transporte y mantenimiento de vehículos"
  },
  {
    "id": "fp-vidrio",
    "label": "FP · Vidrio y cerámica"
  },
  {
    "id": "fp-comun",
    "label": "FP · Común a todas las familias"
  }
];

/** Por slug de la especialidad. */
export const SPECIALTY_CATALOG: Record<string, CatalogSpecialty> = {
  "administracion-de-empresas": {
    "name": "Administración de Empresas",
    "group": "fp-administracion",
    "topics": 75
  },
  "aleman": {
    "name": "Alemán",
    "group": "idiomas",
    "topics": 69
  },
  "analisis-y-quimica-industrial": {
    "name": "Análisis y Química Industrial",
    "group": "fp-quimica",
    "topics": 73
  },
  "asesoria-y-procesos-de-imagen-personal": {
    "name": "Asesoría y Procesos de Imagen Personal",
    "group": "fp-imagen-personal",
    "topics": 74
  },
  "biologia-y-geologia": {
    "name": "Biología y Geología",
    "group": "eso-bachillerato",
    "topics": 75
  },
  "construcciones-civiles-y-edificacion": {
    "name": "Construcciones Civiles y Edificación",
    "group": "fp-edificacion",
    "topics": 69
  },
  "dibujo": {
    "name": "Dibujo",
    "group": "artes-ef",
    "topics": 72
  },
  "economia": {
    "name": "Economía",
    "group": "eso-bachillerato",
    "topics": 71
  },
  "educacion-fisica": {
    "name": "Educación Física",
    "group": "artes-ef",
    "topics": 65
  },
  "equipos-electronicos": {
    "name": "Equipos Electrónicos",
    "group": "fp-electricidad",
    "topics": 70
  },
  "filosofia": {
    "name": "Filosofía",
    "group": "eso-bachillerato",
    "topics": 71
  },
  "fisica-y-quimica": {
    "name": "Física y Química",
    "group": "eso-bachillerato",
    "topics": 75
  },
  "formacion-y-orientacion-laboral": {
    "name": "Formación y Orientación Laboral",
    "group": "fp-comun",
    "topics": 69
  },
  "frances": {
    "name": "Francés",
    "group": "idiomas",
    "topics": 68
  },
  "geografia-e-historia": {
    "name": "Geografía e Historia",
    "group": "eso-bachillerato",
    "topics": 72
  },
  "griego": {
    "name": "Griego",
    "group": "eso-bachillerato",
    "topics": 68
  },
  "hosteleria-y-turismo": {
    "name": "Hostelería y Turismo",
    "group": "fp-hosteleria",
    "topics": 67
  },
  "informatica": {
    "name": "Informática",
    "group": "fp-informatica",
    "topics": 74
  },
  "ingles": {
    "name": "Inglés",
    "group": "idiomas",
    "topics": 69
  },
  "instalacion-y-mantenimiento-de-equipos-termicos-y-de-fluidos": {
    "name": "Instalación y Mantenimiento de Equipos Térmicos y de Fluidos",
    "group": "fp-energia",
    "topics": 70
  },
  "instalaciones-electrotecnicas": {
    "name": "Instalaciones Electrotécnicas",
    "group": "fp-electricidad",
    "topics": 70
  },
  "instalaciones-y-equipos-de-cria-y-cultivo": {
    "name": "Instalaciones y Equipos de Cría y Cultivo",
    "group": "fp-maritimo",
    "topics": 60
  },
  "intervencion-sociocomunitaria": {
    "name": "Intervención Sociocomunitaria",
    "group": "fp-socioculturales",
    "topics": 69
  },
  "italiano": {
    "name": "Italiano",
    "group": "idiomas",
    "topics": 68
  },
  "laboratorio": {
    "name": "Laboratorio",
    "group": "fp-quimica",
    "topics": 66
  },
  "latin": {
    "name": "Latín",
    "group": "eso-bachillerato",
    "topics": 68
  },
  "lengua-castellana-y-literatura": {
    "name": "Lengua Castellana y Literatura",
    "group": "eso-bachillerato",
    "topics": 72
  },
  "lengua-catalana-y-literatura": {
    "name": "Lengua Catalana y Literatura",
    "group": "lenguas-comunidad",
    "community": "islas-baleares",
    "topics": 71
  },
  "lengua-gallega-y-literatura": {
    "name": "Lengua Gallega y Literatura",
    "group": "lenguas-comunidad",
    "community": "galicia",
    "topics": 72
  },
  "lengua-y-literatura-valenciana": {
    "name": "Lengua y Literatura Valenciana",
    "group": "lenguas-comunidad",
    "community": "comunidad-valenciana",
    "topics": 71
  },
  "lengua-y-literatura-vasca-navarra": {
    "name": "Lengua y Literatura Vasca",
    "group": "lenguas-comunidad",
    "community": "navarra",
    "topics": 69
  },
  "lengua-y-literatura-vasca-pais-vasco": {
    "name": "Lengua y Literatura Vasca",
    "group": "lenguas-comunidad",
    "community": "pais-vasco",
    "topics": 75
  },
  "llengua-catalana-i-literatura": {
    "name": "Llengua Catalana i Literatura",
    "group": "lenguas-comunidad",
    "community": "cataluna",
    "topics": 71
  },
  "maquinas-servicios-y-produccion": {
    "name": "Máquinas, Servicios y Producción",
    "group": "fp-energia",
    "topics": 65
  },
  "matematicas": {
    "name": "Matemáticas",
    "group": "eso-bachillerato",
    "topics": 71
  },
  "musica": {
    "name": "Música",
    "group": "artes-ef",
    "topics": 70
  },
  "navegacion-e-instalaciones-marinas": {
    "name": "Navegación e Instalaciones Marinas",
    "group": "fp-maritimo",
    "topics": 69
  },
  "oficina-de-proyectos-de-construccion": {
    "name": "Oficina de Proyectos de Construcción",
    "group": "fp-edificacion",
    "topics": 65
  },
  "oficina-de-proyectos-de-fabricacion-mecanica": {
    "name": "Oficina de Proyectos de Fabricación Mecánica",
    "group": "fp-fabricacion",
    "topics": 68
  },
  "operaciones-de-procesos": {
    "name": "Operaciones de Procesos",
    "group": "fp-quimica",
    "topics": 67
  },
  "operaciones-y-equipos-de-elaboracion-de-productos-alimentarios": {
    "name": "Operaciones y Equipos de Elaboración de Productos Alimentarios",
    "group": "fp-alimentarias",
    "topics": 71
  },
  "operaciones-y-equipos-de-produccion-agraria": {
    "name": "Operaciones y Equipos de Producción Agraria",
    "group": "fp-agraria",
    "topics": 66
  },
  "organizacion-y-gestion-comercial": {
    "name": "Organización y Gestión Comercial",
    "group": "fp-comercio",
    "topics": 71
  },
  "organizacion-y-procesos-de-mantenimiento-de-vehiculos": {
    "name": "Organización y Procesos de Mantenimiento de Vehículos",
    "group": "fp-vehiculos",
    "topics": 67
  },
  "organizacion-y-proyectos-de-fabricacion-mecanica": {
    "name": "Organización y Proyectos de Fabricación Mecánica",
    "group": "fp-fabricacion",
    "topics": 75
  },
  "organizacion-y-proyectos-de-sistemas-energeticos": {
    "name": "Organización y Proyectos de Sistemas Energéticos",
    "group": "fp-energia",
    "topics": 74
  },
  "orientacion-educativa": {
    "name": "Orientación Educativa",
    "group": "orientacion",
    "topics": 68
  },
  "portugues": {
    "name": "Portugués",
    "group": "idiomas",
    "topics": 69
  },
  "procedimientos-de-diagnostico-clinico-y-ortoprotesico": {
    "name": "Procedimientos de Diagnóstico Clínico y Ortoprotésico",
    "group": "fp-sanidad",
    "topics": 73
  },
  "procedimientos-sanitarios-y-asistenciales": {
    "name": "Procedimientos Sanitarios y Asistenciales",
    "group": "fp-sanidad",
    "topics": 69
  },
  "procesos-comerciales": {
    "name": "Procesos Comerciales",
    "group": "fp-comercio",
    "topics": 65
  },
  "procesos-de-cultivo-acuicola": {
    "name": "Procesos de Cultivo Acuícola",
    "group": "fp-maritimo",
    "topics": 60
  },
  "procesos-de-gestion-administrativa": {
    "name": "Procesos de Gestión Administrativa",
    "group": "fp-administracion",
    "topics": 61
  },
  "procesos-de-produccion-agraria": {
    "name": "Procesos de Producción Agraria",
    "group": "fp-agraria",
    "topics": 67
  },
  "procesos-diagnosticos-clinicos-y-productos-ortoprotesicos": {
    "name": "Procesos Diagnósticos Clínicos y Productos Ortoprotésicos",
    "group": "fp-sanidad",
    "topics": 71
  },
  "procesos-en-la-industria-alimentaria": {
    "name": "Procesos en la Industria Alimentaria",
    "group": "fp-alimentarias",
    "topics": 73
  },
  "procesos-sanitarios": {
    "name": "Procesos Sanitarios",
    "group": "fp-sanidad",
    "topics": 71
  },
  "procesos-y-medios-de-comunicacion": {
    "name": "Procesos y Medios de Comunicación",
    "group": "fp-imagen-sonido",
    "topics": 61
  },
  "procesos-y-productos-de-textil-confeccion-y-piel": {
    "name": "Procesos y Productos de Textil, Confección y Piel",
    "group": "fp-textil",
    "topics": 71
  },
  "procesos-y-productos-de-vidrio-y-ceramica": {
    "name": "Procesos y Productos de Vidrio y Cerámica",
    "group": "fp-vidrio",
    "topics": 71
  },
  "procesos-y-productos-en-artes-graficas": {
    "name": "Procesos y Productos en Artes Gráficas",
    "group": "fp-artes-graficas",
    "topics": 69
  },
  "procesos-y-productos-en-madera-y-mueble": {
    "name": "Procesos y Productos en Madera y Mueble",
    "group": "fp-madera",
    "topics": 70
  },
  "produccion-textil-y-tratamientos-fisico-quimicos": {
    "name": "Producción Textil y Tratamientos Físico-Químicos",
    "group": "fp-textil",
    "topics": 64
  },
  "servicios-a-la-comunidad": {
    "name": "Servicios a la Comunidad",
    "group": "fp-socioculturales",
    "topics": 49
  },
  "sistemas-electronicos": {
    "name": "Sistemas Electrónicos",
    "group": "fp-electricidad",
    "topics": 70
  },
  "sistemas-electrotecnicos-y-automaticos": {
    "name": "Sistemas Electrotécnicos y Automáticos",
    "group": "fp-electricidad",
    "topics": 72
  },
  "sistemas-y-aplicaciones-informaticas": {
    "name": "Sistemas y Aplicaciones Informáticas",
    "group": "fp-informatica",
    "topics": 65
  },
  "tecnicas-y-procedimientos-de-imagen-y-sonido": {
    "name": "Técnicas y Procedimientos de Imagen y Sonido",
    "group": "fp-imagen-sonido",
    "topics": 58
  },
  "tecnologia": {
    "name": "Tecnología",
    "group": "eso-bachillerato",
    "topics": 71
  }
};

/** Nombre de la comunidad de cada lengua propia, para leerlo sin la base de datos. */
export const COMMUNITY_LABELS: Record<string, string> = {
  "islas-baleares": "Islas Baleares",
  "galicia": "Galicia",
  "comunidad-valenciana": "Comunidad Valenciana",
  "navarra": "Navarra",
  "pais-vasco": "País Vasco",
  "cataluna": "Cataluña"
};
