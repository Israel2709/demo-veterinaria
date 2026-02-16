export interface Testimonial {
  id: string;
  author: string;
  role: string;
  pet: string;
  content: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    author: "María González",
    role: "Dueña de Luna (gata)",
    pet: "Luna",
    content:
      "Llevé a Luna por una revisión y me explicaron todo con calma. El trato fue muy humano y me dieron un plan claro para su alimentación. Muy recomendable.",
    rating: 5,
  },
  {
    id: "2",
    author: "Roberto Sánchez",
    role: "Dueño de Max (perro)",
    pet: "Max",
    content:
      "Max tuvo que ser operado y el equipo nos mantuvo informados en todo momento. Las indicaciones para casa fueron claras y el seguimiento muy bueno.",
    rating: 5,
  },
  {
    id: "3",
    author: "Ana Martínez",
    role: "Dueña de Nala y Simba",
    pet: "Nala y Simba",
    content:
      "Vacunación y desparasitación siempre al día. Me gusta que me recuerden las fechas y que expliquen qué lleva cada vacuna. Profesionales y cercanos.",
    rating: 5,
  },
  {
    id: "4",
    author: "Carlos Ruiz",
    role: "Dueño de Rocky (perro)",
    pet: "Rocky",
    content:
      "Rocky es nervioso y en VitalVet lo manejan con paciencia. La consulta no fue apresurada y me dieron tips para calmarlo en casa. Excelente experiencia.",
    rating: 5,
  },
  {
    id: "5",
    author: "Laura Fernández",
    role: "Dueña de Mishi (gata)",
    pet: "Mishi",
    content:
      "Llevé a Mishi para estética y baño. Quedó impecable y me explicaron cómo mantener su pelaje. Precios razonables y muy buena atención.",
    rating: 5,
  },
];
