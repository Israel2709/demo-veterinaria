export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export const team: TeamMember[] = [
  {
    id: "1",
    name: "Dra. Elena Morales",
    role: "MVZ – Medicina general y cirugía",
    bio: "Más de 10 años de experiencia en clínica de pequeños. Enfocada en medicina preventiva y cirugía programada.",
    image: "/team/placeholder-1.svg",
  },
  {
    id: "2",
    name: "Dr. Javier Reyes",
    role: "MVZ – Consulta y diagnóstico",
    bio: "Especial interés en diagnóstico por laboratorio e imagen. Apasionado por la comunicación clara con los dueños.",
    image: "/team/placeholder-2.svg",
  },
  {
    id: "3",
    name: "Laura Hernández",
    role: "Auxiliar veterinaria",
    bio: "Responsable del área de recepción, toma de muestras y apoyo en consulta. Siempre con una sonrisa para las mascotas.",
    image: "/team/placeholder-3.svg",
  },
  {
    id: "4",
    name: "Carmen Vega",
    role: "Estética y peluquería canina",
    bio: "Certificada en estética canina y felina. Baño, corte y cuidado del pelaje con productos seguros para cada tipo de piel.",
    image: "/team/placeholder-4.svg",
  },
];
