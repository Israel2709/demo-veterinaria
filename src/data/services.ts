import type { IconType } from "react-icons";
import {
  FiActivity,
  FiScissors,
  FiAlertCircle,
  FiDroplet,
  FiPackage,
  FiTrendingUp,
} from "react-icons/fi";

export interface Service {
  id: string;
  title: string;
  slug: string;
  description: string;
  icon: IconType;
  includes: string[];
}

export const services: Service[] = [
  {
    id: "1",
    title: "Consulta general",
    slug: "consulta-general",
    description:
      "Revisión de salud completa, exploración física y orientación para el cuidado de tu mascota.",
    icon: FiActivity,
    includes: [
      "Exploración física",
      "Historial clínico",
      "Recomendaciones de cuidado",
    ],
  },
  {
    id: "2",
    title: "Vacunación y desparasitación",
    slug: "vacunacion-desparasitacion",
    description:
      "Esquemas de vacunación según especie y edad, y planes de desparasitación preventiva.",
    icon: FiDroplet,
    includes: [
      "Esquema personalizado",
      "Cartilla de vacunación",
      "Desparasitantes de amplio espectro",
    ],
  },
  {
    id: "3",
    title: "Urgencias",
    slug: "urgencias",
    description:
      "Orientación y priorización en situaciones de emergencia. Te guiamos sobre los primeros pasos.",
    icon: FiAlertCircle,
    includes: [
      "Evaluación inicial por teléfono",
      "Priorización de atención",
      "Recomendaciones inmediatas",
    ],
  },
  {
    id: "4",
    title: "Estética y baño",
    slug: "estetica-bano",
    description:
      "Baño, corte de pelo y uñas, higiene dental básica y cuidado del pelaje.",
    icon: FiScissors,
    includes: [
      "Baño con productos adecuados",
      "Corte de uñas",
      "Cepillado y desenredo",
    ],
  },
  {
    id: "5",
    title: "Cirugía",
    slug: "cirugia",
    description:
      "Cirugías programadas en instalaciones equipadas, con protocolos de esterilidad y monitoreo.",
    icon: FiPackage,
    includes: [
      "Evaluación prequirúrgica",
      "Monitoreo durante el procedimiento",
      "Indicaciones postoperatorias",
    ],
  },
  {
    id: "6",
    title: "Laboratorio y diagnóstico",
    slug: "laboratorio-diagnostico",
    description:
      "Análisis clínicos, estudios de imagen y apoyo diagnóstico para un seguimiento preciso.",
    icon: FiTrendingUp,
    includes: [
      "Biometrías y química sanguínea",
      "Análisis de orina y heces",
      "Radiografías y ecografía",
    ],
  },
];

export const processSteps = [
  {
    step: 1,
    title: "Evaluación",
    description:
      "Revisamos el estado de tu mascota y recabamos su historial para un diagnóstico adecuado.",
  },
  {
    step: 2,
    title: "Plan de atención",
    description:
      "Te explicamos las opciones de tratamiento o seguimiento y acordamos el mejor camino.",
  },
  {
    step: 3,
    title: "Seguimiento",
    description:
      "Damos indicaciones claras para casa y, si aplica, citas de control.",
  },
];
