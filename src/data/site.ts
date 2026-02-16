export const site = {
  name: "Clínica Veterinaria VitalVet",
  slogan: "Cuidado con ciencia y corazón.",
  phone: "+52 55 1234 5678",
  whatsapp: "+525598765432",
  email: "hola@vitalvet.demo",
  address: "Av. Insurgentes Sur 1234, Col. Del Valle, CDMX",
  schedule: {
    weekdays: "Lun–Vie: 9:00–19:00",
    saturday: "Sáb: 10:00–15:00",
    sunday: "Dom: Cerrado",
  },
  social: {
    facebook: "https://facebook.com/vitalvet.demo",
    instagram: "https://instagram.com/vitalvet.demo",
    twitter: "https://twitter.com/vitalvet.demo",
  },
  whyUs: [
    "Trato humano y respetuoso con tu mascota y contigo.",
    "Protocolos de atención basados en buenas prácticas.",
    "Comunicación clara: te explicamos cada paso y las opciones.",
    "Seguimiento cuando lo necesites: no te dejamos solos después de la consulta.",
  ],
  heroTrust: [
    { label: "Equipo con experiencia clínica", description: "Profesionales dedicados al bienestar animal." },
    { label: "Atención preventiva", description: "Vacunación, desparasitación y chequeos." },
    { label: "Laboratorio y diagnóstico", description: "Apoyo para un seguimiento preciso." },
  ],
} as const;
