export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const faqs: FAQItem[] = [
  {
    id: "1",
    question: "¿Necesito cita previa?",
    answer:
      "Sí, te recomendamos agendar para garantizar tu lugar y evitar esperas. En urgencias te orientamos por teléfono para priorizar según el caso.",
  },
  {
    id: "2",
    question: "¿Atienden especies además de perros y gatos?",
    answer:
      "Nuestra práctica está enfocada principalmente en perros y gatos. Para otras especies podemos orientarte o derivarte con un especialista.",
  },
  {
    id: "3",
    question: "¿Qué debo llevar a la primera consulta?",
    answer:
      "Trae a tu mascota en transportadora o con correa según corresponda, y si tienes cartilla de vacunación o estudios previos, tráelos para el historial.",
  },
  {
    id: "4",
    question: "¿Ofrecen planes de pago o financiamiento?",
    answer:
      "Algunos servicios pueden pagarse en una sola exhibición; para procedimientos mayores te explicamos las opciones al momento de la evaluación.",
  },
  {
    id: "5",
    question: "¿Cómo preparo a mi mascota para una cirugía?",
    answer:
      "Te daremos indicaciones específicas según el procedimiento (ayuno, horarios, etc.) en la cita prequirúrgica. Es importante seguirlas para su seguridad.",
  },
  {
    id: "6",
    question: "¿Hacen visitas a domicilio?",
    answer:
      "Por el momento toda la atención es en la clínica, donde contamos con el equipo y las condiciones adecuadas para la exploración y los estudios.",
  },
  {
    id: "7",
    question: "¿Qué horarios tienen?",
    answer:
      "Lunes a viernes de 9:00 a 19:00, sábados de 10:00 a 15:00. Domingos cerrado. Para urgencias fuera de horario te orientamos sobre opciones disponibles.",
  },
  {
    id: "8",
    question: "¿Puedo quedarme con mi mascota durante la consulta?",
    answer:
      "Sí, en la mayoría de los casos el dueño puede estar presente. En algunos procedimientos (por ejemplo toma de muestras o radiografías) te indicaremos si es mejor esperar fuera por seguridad.",
  },
];
