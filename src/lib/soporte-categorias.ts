// Pantalla de entrada del formulario público de soporte (/soporte).
// Tres opciones guían a la persona a su formulario. La categoría orienta la
// clasificación y queda como prefijo del asunto; no requiere columnas nuevas.
// En General, la categoría decide el área concreta (aires, infraestructura o
// equipo general); en Biomédico y Tecnología el área es la del propio tipo.
import type { AreaKey } from "./areas";

export type TipoSoporte = "general" | "biomedico" | "tecnologia";
export const TIPOS_SOPORTE_ORDEN = ["general", "biomedico", "tecnologia"] as const satisfies readonly TipoSoporte[];

export interface InfoTipoSoporte {
  titulo: string;
  descripcion: string;
  ejemplos: string;
  icono: string;
  color: string;
  fondo: string;
  intro: string;
  aviso: string | null;
  ayudaCategoria: string;
  placeholderAsunto: string;
  placeholderDescripcion: string;
}

export const TIPOS_SOPORTE: Record<TipoSoporte, InfoTipoSoporte> = {
  general: {
    titulo: "Mantenimiento general",
    descripcion: "Instalaciones, servicios básicos y equipos no médicos.",
    ejemplos: "Fontanería, electricidad, aire acondicionado, puertas, mobiliario.",
    icono: "🔧",
    color: "#1E2142",
    fondo: "#EEF0F7",
    intro: "Su solicitud llegará al equipo de Mantenimiento General.",
    aviso: "Ante una fuga mayor, olor a quemado, chispas o riesgo para personas, aleje a las personas del área, llame de inmediato a Mantenimiento y marque la prioridad como Urgente.",
    ayudaCategoria: "Elija la categoría más cercana. Si no está seguro, déjela en blanco.",
    placeholderAsunto: "Ej.: Fuga de agua en lavamanos del baño de pacientes",
    placeholderDescripcion: "¿Qué ocurre? ¿Desde cuándo? ¿Afecta la atención de pacientes o el uso del área?",
  },
  biomedico: {
    titulo: "Biomédico",
    descripcion: "Equipos médicos utilizados en la atención de pacientes.",
    ejemplos: "Monitores, bombas de infusión, ventiladores, desfibriladores, equipos de imagen.",
    icono: "🩺",
    color: "#23417D",
    fondo: "#EDF2FB",
    intro: "Su solicitud llegará al equipo de Ingeniería Biomédica.",
    aviso: "Si el equipo falló durante el uso con un paciente o representa un riesgo, retírelo de uso, identifíquelo como fuera de servicio, sustitúyalo si es posible y llame a Ingeniería Biomédica. Marque la prioridad como Urgente.",
    ayudaCategoria: "Seleccione lo que mejor describe la falla. Si conoce el equipo, selecciónelo más abajo.",
    placeholderAsunto: "Ej.: Monitor de signos vitales de la cama 4 no enciende",
    placeholderDescripcion: "Describa la falla o alarma, el mensaje que aparece en pantalla y si el equipo estaba en uso con un paciente.",
  },
  tecnologia: {
    titulo: "Tecnología",
    descripcion: "Equipos informáticos, comunicaciones y sistemas.",
    ejemplos: "Computadoras, impresoras, teléfonos, red e internet, programas.",
    icono: "💻",
    color: "#155E63",
    fondo: "#E8F4F4",
    intro: "Su solicitud llegará al equipo de Tecnología.",
    aviso: "Nunca escriba contraseñas en este formulario. Si puede, indique el nombre o la etiqueta del equipo y su extensión telefónica.",
    ayudaCategoria: "Seleccione el tipo de equipo o servicio afectado.",
    placeholderAsunto: "Ej.: Impresora de admisión no imprime",
    placeholderDescripcion: "¿Qué equipo o programa falla? ¿Qué mensaje aparece? ¿Afecta a una persona o a toda el área?",
  },
};

export interface CategoriaSoporte {
  valor: string;
  /** Texto del selector. */
  etiqueta: string;
  /** Prefijo del asunto: identifica la categoría en bandejas y correos. */
  corta: string;
  /** Área de destino; vacío = General sin clasificar (se recibe como equipo general). */
  area: AreaKey | "";
}

export const CATEGORIAS_SOPORTE: Record<TipoSoporte, CategoriaSoporte[]> = {
  general: [
    { valor: "fontaneria", etiqueta: "Fontanería (fugas, lavamanos, sanitarios, drenajes)", corta: "Fontanería", area: "infraestructura" },
    { valor: "electrico", etiqueta: "Eléctrico (tomacorrientes, iluminación, interruptores)", corta: "Eléctrico", area: "infraestructura" },
    { valor: "aire", etiqueta: "Aire acondicionado y ventilación", corta: "Aire acondicionado", area: "aires" },
    { valor: "infraestructura", etiqueta: "Infraestructura (puertas, paredes, techos, pisos, cerraduras)", corta: "Infraestructura", area: "infraestructura" },
    { valor: "mobiliario", etiqueta: "Mobiliario y equipos generales", corta: "Mobiliario y equipos", area: "equipo_general" },
  ],
  biomedico: [
    { valor: "falla", etiqueta: "Falla o alarma del equipo", corta: "Falla o alarma", area: "biomedico" },
    { valor: "no-enciende", etiqueta: "El equipo no enciende", corta: "No enciende", area: "biomedico" },
    { valor: "accesorio", etiqueta: "Accesorio, sensor o cable dañado", corta: "Accesorio", area: "biomedico" },
    { valor: "revision", etiqueta: "Solicitud de revisión o verificación", corta: "Revisión", area: "biomedico" },
  ],
  tecnologia: [
    { valor: "computadora", etiqueta: "Computadora o laptop", corta: "Computadora", area: "tecnologia" },
    { valor: "impresora", etiqueta: "Impresora o escáner", corta: "Impresora", area: "tecnologia" },
    { valor: "telefono", etiqueta: "Teléfono o extensión", corta: "Teléfono", area: "tecnologia" },
    { valor: "red", etiqueta: "Red, internet o wifi", corta: "Red", area: "tecnologia" },
    { valor: "sistema", etiqueta: "Sistema o programa", corta: "Sistema", area: "tecnologia" },
  ],
};

/** Categoría que se preselecciona cuando un enlace o un equipo trae un área General. */
export const CATEGORIA_POR_AREA: Partial<Record<AreaKey, string>> = {
  aires: "aire",
  infraestructura: "infraestructura",
};
