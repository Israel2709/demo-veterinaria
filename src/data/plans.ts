export interface Plan {
  id: string;
  name: string;
  description: string;
  priceFrom: string;
  features: string[];
  note?: string;
  highlighted?: boolean;
}

export const plans: Plan[] = [
  {
    id: "preventivo",
    name: "Preventivo",
    description: "Para mantener la salud de tu mascota a lo largo del año.",
    priceFrom: "Desde $XXX",
    features: [
      "Consulta de revisión anual",
      "Esquema de vacunación al día",
      "Desparasitación programada",
      "Indicaciones de alimentación y cuidado",
    ],
    note: "Precio varía según especie, peso y esquema aplicable.",
  },
  {
    id: "senior",
    name: "Senior",
    description: "Atención pensada para mascotas adultas mayores.",
    priceFrom: "Desde $XXX",
    features: [
      "Consulta geriátrica",
      "Perfil básico de laboratorio",
      "Revisión dental y articular",
      "Recomendaciones de estilo de vida",
    ],
    note: "Incluye evaluación inicial; estudios adicionales según criterio del MVZ.",
    highlighted: true,
  },
  {
    id: "cachorro",
    name: "Cachorro / Gatito",
    description: "Todo lo que necesita tu nueva mascota en su primera etapa.",
    priceFrom: "Desde $XXX",
    features: [
      "Consulta de bienvenida",
      "Esquema de vacunación inicial",
      "Desparasitación",
      "Guía de socialización y cuidados",
    ],
    note: "El costo total depende del número de visitas y vacunas indicadas.",
  },
];
