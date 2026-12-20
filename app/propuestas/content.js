import { areasDePractica } from "../consts";

export const phone = "744 293 7245";
export const telephone = "tel:+527442937245";
export const email = "erickgaleana07@gmail.com";
export const whatsappFor = (topic) => "https://wa.me/527442937245?text=" + encodeURIComponent(topic ? `¡Hola! Me gustaría solicitar asesoría sobre ${topic}.` : "¡Hola! Me gustaría recibir información sobre tus servicios jurídicos.");
export const whatsapp = whatsappFor();

const extra = {
  "Divorcios": { category: "Familiar", situation: "Quiero separarme y necesito conocer mis opciones.", copy: "Orientación y representación en divorcios, acuerdos familiares, división de bienes y asuntos relacionados con los hijos." },
  "Contratos Legales": { category: "Mercantil", situation: "Necesito revisar un contrato antes de firmarlo.", copy: "Elaboración y revisión de contratos, así como representación en controversias relacionadas con su cumplimiento." },
  "Usucapión": { category: "Civil", situation: "Tengo una propiedad y quiero revisar cómo regularizarla.", copy: "Asesoría sobre situaciones de posesión y propiedad, con revisión de antecedentes, documentos y alternativas jurídicas." },
  "Sucesiones": { category: "Civil", situation: "Mi familia necesita resolver una herencia.", copy: "Orientación en juicios sucesorios, con o sin testamento, para entender la situación de los bienes y las personas involucradas." },
  "Guarda y Custodia": { category: "Familiar", situation: "Necesito orientación sobre la convivencia y el cuidado de mis hijos.", copy: "Atención a asuntos de guarda, custodia y convivencia familiar, con especial consideración por el bienestar de niñas, niños y adolescentes." },
  "Reconocimiento de Paternidad": { category: "Familiar", situation: "Necesito aclarar una cuestión de filiación.", copy: "Asesoría y representación en procedimientos relacionados con el reconocimiento o la impugnación de la paternidad." },
  "Despido Injustificado": { category: "Laboral", situation: "Perdí mi empleo y quiero comprender mi situación.", copy: "Revisión de circunstancias y documentos relacionados con el despido y orientación sobre las alternativas para defender derechos laborales." },
  "Requerimiento de Pago": { category: "Mercantil", situation: "Tengo un pago pendiente que necesito recuperar.", copy: "Análisis de adeudos, documentos y acuerdos, así como orientación para determinar posibles vías de reclamación." },
  "Otros": { category: "Otros", situation: "Mi situación no aparece en este listado.", copy: "Consulta sobre patria potestad, tutela, desahucio, amparos y otros asuntos jurídicos. Cada situación se revisa de manera individual." },
};

export const services = areasDePractica.map(area => ({
  ...area,
  ...extra[area.title],
  title: area.title === "Otros" ? "Otros asuntos jurídicos" : area.title,
}));

export const categories = [
  { name: "Familiar", label: "Familia", description: "Divorcio, guarda y custodia, filiación y asuntos familiares.", icon: "/icons/family.png" },
  { name: "Civil", label: "Patrimonio", description: "Propiedades, posesión, herencias y sucesiones.", icon: "/icons/house.png" },
  { name: "Mercantil", label: "Contratos y cobros", description: "Contratos, obligaciones y recuperación de pagos.", icon: "/icons/contract.png" },
  { name: "Laboral", label: "Trabajo", description: "Despidos y orientación en asuntos laborales.", icon: "/icons/fired.png" },
];

export const processSteps = [
  { title: "Cuéntame tu situación", description: "Conversamos sobre lo ocurrido, lo que te preocupa y lo que necesitas resolver. No tienes que conocer términos jurídicos.", icon: "/icons/phone2.png" },
  { title: "Revisemos tu caso", description: "Identificamos los antecedentes y documentos pertinentes para comprender las alternativas de atención.", icon: "/icons/contract.png" },
  { title: "Definimos los siguientes pasos", description: "Conversamos sobre el alcance de la asesoría, los pasos que correspondan y la forma de trabajar antes de continuar.", icon: "/icons/justice.png" },
];

export const preparations = [
  "Una explicación breve de lo que ocurrió.",
  "Fechas importantes o comunicaciones relacionadas.",
  "Documentos que tengas a la mano, como contratos, recibos o notificaciones.",
  "Las preguntas que quisieras resolver durante la consulta.",
];

export const faqs = [
  { q: "¿Cómo solicito una consulta?", a: "Puedes comunicarte por WhatsApp, teléfono o mediante el formulario de esta página. Describe brevemente tu situación para coordinar el primer contacto." },
  { q: "¿Qué información debo preparar?", a: "Anota los hechos principales, las fechas que recuerdes y las preguntas que quieras aclarar. No es necesario enviar documentos sensibles en el primer mensaje." },
  { q: "¿Qué pasa si no sé qué tipo de servicio necesito?", a: "No necesitas identificar una rama del derecho antes de comunicarte. Explícame tu situación con tus propias palabras para valorar cómo orientarte." },
  { q: "¿Cuánto cuesta una asesoría?", a: "Comunícate para consultar los honorarios y el alcance de la atención. Estos aspectos pueden variar según las características del caso; no se publica una tarifa única." },
  { q: "¿Cuánto tiempo puede durar mi asunto?", a: "Depende de los hechos, los documentos y la naturaleza del asunto. La duración se valora individualmente; no es posible garantizar un plazo ni un resultado." },
  { q: "¿Dónde se ofrece la atención?", a: "La práctica jurídica se encuentra en Acapulco, Guerrero. Ponte en contacto para confirmar la modalidad, disponibilidad y lugar de la consulta." },
];
