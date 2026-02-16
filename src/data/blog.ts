export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: number;
  tags: string[];
  content: { type: "paragraph" | "heading"; text: string }[];
  relatedSlugs?: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "calendario-vacunacion-guia-basica",
    title: "Calendario de vacunación: guía básica",
    excerpt:
      "Conoce las vacunas esenciales para perros y gatos y en qué momento aplicarlas para una protección adecuada.",
    date: "2024-01-15",
    readTime: 5,
    tags: ["Vacunación", "Prevención", "Cachorros", "Gatitos"],
    relatedSlugs: ["chequeo-anual-por-que-importa", "pulgas-garrapatas-prevencion"],
    content: [
      { type: "heading", text: "¿Por qué vacunar?" },
      {
        type: "paragraph",
        text: "Las vacunas ayudan a prevenir enfermedades graves en perros y gatos. Un esquema bien aplicado y a tiempo reduce riesgos y contribuye a que tu mascota tenga una vida más larga y sana.",
      },
      { type: "heading", text: "Perros" },
      {
        type: "paragraph",
        text: "En cachorros suele iniciarse alrededor de las 6–8 semanas con vacunas como parvovirus, moquillo y otras según criterio del veterinario. Se aplican refuerzos cada 2–4 semanas hasta completar el esquema, y luego refuerzos anuales o según el protocolo que te indiquen.",
      },
      { type: "heading", text: "Gatos" },
      {
        type: "paragraph",
        text: "En gatitos el esquema puede comenzar hacia las 6–8 semanas (panleucopenia, rinotraqueitis, calicivirus, etc.) con refuerzos hasta las 16 semanas aproximadamente. La vacuna contra la leucemia felina se recomienda según estilo de vida (interior vs exterior).",
      },
      { type: "heading", text: "Recomendación" },
      {
        type: "paragraph",
        text: "Cada mascota es distinta. La edad, raza, lugar donde vive y contacto con otros animales influyen en el plan. Por eso el calendario debe definirlo siempre un médico veterinario en consulta.",
      },
    ],
  },
  {
    slug: "senales-dolor-perros-gatos",
    title: "Señales de dolor en perros y gatos",
    excerpt:
      "Los animales no siempre vocalizan el dolor. Aprende a identificar cambios de comportamiento y postura que pueden indicar malestar.",
    date: "2024-02-01",
    readTime: 6,
    tags: ["Dolor", "Comportamiento", "Perros", "Gatos"],
    relatedSlugs: ["cuidados-post-operatorios-casa", "chequeo-anual-por-que-importa"],
    content: [
      { type: "heading", text: "Por qué cuesta detectarlo" },
      {
        type: "paragraph",
        text: "Perros y gatos suelen ocultar el dolor por instinto. Como dueños, debemos estar atentos a cambios sutiles en su comportamiento, actividad y postura.",
      },
      { type: "heading", text: "Señales frecuentes" },
      {
        type: "paragraph",
        text: "Cojeo, rechazo a saltar o subir escaleras, dificultad para levantarse, lamer o morder una zona concreta, pérdida de apetito, irritabilidad o aislamiento. En gatos también puede verse postura encorvada, esconderse más o dejar de usar el arenero si les duele al entrar.",
      },
      { type: "heading", text: "Qué hacer" },
      {
        type: "paragraph",
        text: "Si notas algo raro o persistente, no mediques por tu cuenta. Un chequeo veterinario permite identificar la causa y dar el tratamiento adecuado.",
      },
    ],
  },
  {
    slug: "como-elegir-mejor-alimento",
    title: "Cómo elegir el mejor alimento",
    excerpt:
      "Claves para elegir un alimento adecuado según la especie, edad y condición de tu mascota.",
    date: "2024-02-10",
    readTime: 5,
    tags: ["Nutrición", "Alimentación", "Perros", "Gatos"],
    relatedSlugs: ["calendario-vacunacion-guia-basica", "chequeo-anual-por-que-importa"],
    content: [
      { type: "heading", text: "Especie y edad" },
      {
        type: "paragraph",
        text: "Perros y gatos tienen necesidades distintas. Dentro de cada especie, un cachorro o gatito no come lo mismo que un adulto o un senior. Busca fórmulas etiquetadas para la etapa de vida correcta.",
      },
      { type: "heading", text: "Ingredientes y etiquetado" },
      {
        type: "paragraph",
        text: "Revisa que el producto indique que es completo y balanceado para la especie. La lista de ingredientes y el análisis garantizado (proteína, grasa, fibra) te dan una idea de la calidad. En caso de dudas, tu veterinario puede orientarte.",
      },
      { type: "heading", text: "Condiciones especiales" },
      {
        type: "paragraph",
        text: "Si tu mascota tiene sobrepeso, alergias o alguna enfermedad, puede necesitar una dieta específica. Eso debe definirlo el MVZ para evitar deficiencias o excesos.",
      },
    ],
  },
  {
    slug: "cuidados-post-operatorios-casa",
    title: "Cuidados post-operatorios en casa",
    excerpt:
      "Qué hacer después de una cirugía para que tu mascota se recupere bien y sin complicaciones.",
    date: "2024-03-05",
    readTime: 6,
    tags: ["Cirugía", "Recuperación", "Cuidados"],
    relatedSlugs: ["senales-dolor-perros-gatos", "chequeo-anual-por-que-importa"],
    content: [
      { type: "heading", text: "Seguir las indicaciones" },
      {
        type: "paragraph",
        text: "Te daremos indicaciones escritas y verbales: reposo, uso de collar isabelino, medicación, cuidados de la herida y signos de alarma. Es importante seguirlas al pie de la letra.",
      },
      { type: "heading", text: "Reposo y entorno" },
      {
        type: "paragraph",
        text: "Evita que salte, corra o suba escaleras según el tiempo indicado. Un espacio tranquilo, sin otros animales que lo inciten a jugar, facilita la recuperación.",
      },
      { type: "heading", text: "Vigilar la herida" },
      {
        type: "paragraph",
        text: "Revisa que no haya enrojecimiento excesivo, hinchazón, secreción o que tu mascota no se esté lamiendo o mordiendo la zona. Ante cualquier duda, contacta a la clínica.",
      },
    ],
  },
  {
    slug: "pulgas-garrapatas-prevencion",
    title: "Pulgas y garrapatas: prevención",
    excerpt:
      "Cómo prevenir parásitos externos y qué hacer si tu mascota ya los tiene.",
    date: "2024-03-18",
    readTime: 5,
    tags: ["Parásitos", "Prevención", "Desparasitación"],
    relatedSlugs: ["calendario-vacunacion-guia-basica", "como-elegir-mejor-alimento"],
    content: [
      { type: "heading", text: "Prevención continua" },
      {
        type: "paragraph",
        text: "En zonas con clima cálido o húmedo, pulgas y garrapatas pueden estar presentes todo el año. Usar un producto antiparasitario de forma regular (pipetas, collares o pastillas según lo que recomiende tu veterinario) reduce el riesgo de infestación y de enfermedades que transmiten.",
      },
      { type: "heading", text: "Revisión y ambiente" },
      {
        type: "paragraph",
        text: "Revisar el pelaje después de paseos y mantener limpio el lugar donde duerme la mascota ayuda. Si hay más de un animal en casa, todos deben estar protegidos.",
      },
      { type: "heading", text: "Si ya hay parásitos" },
      {
        type: "paragraph",
        text: "No uses productos sin consultar. La dosis y el tipo de producto dependen del peso y la especie. Un gato no puede recibir ciertos antiparasitarios de perro. El MVZ te indicará el tratamiento adecuado y cómo tratar el ambiente si es necesario.",
      },
    ],
  },
  {
    slug: "chequeo-anual-por-que-importa",
    title: "Chequeo anual: por qué importa",
    excerpt:
      "Una revisión al año ayuda a detectar problemas a tiempo y a mantener el esquema preventivo al día.",
    date: "2024-04-01",
    readTime: 4,
    tags: ["Prevención", "Consulta", "Salud"],
    relatedSlugs: ["calendario-vacunacion-guia-basica", "senales-dolor-perros-gatos"],
    content: [
      { type: "heading", text: "Más que vacunas" },
      {
        type: "paragraph",
        text: "El chequeo anual no es solo para poner vacunas. El veterinario explora a tu mascota, revisa peso, dentadura, corazón y puede sugerir análisis básicos según la edad. Así se pueden detectar cambios antes de que den síntomas.",
      },
      { type: "heading", text: "Historial actualizado" },
      {
        type: "paragraph",
        text: "Tener un historial al día facilita tomar mejores decisiones si en algún momento tu mascota se enferma. Además, permite ajustar alimentación, desparasitación y cuidados según su etapa de vida.",
      },
      { type: "heading", text: "Paz mental" },
      {
        type: "paragraph",
        text: "Saber que tu mascota está revisada y con su prevención al día te da tranquilidad y a ella más oportunidades de una vida larga y sana.",
      },
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getRelatedPosts(post: BlogPost): BlogPost[] {
  const slugs = post.relatedSlugs ?? [];
  return slugs
    .map((s) => blogPosts.find((p) => p.slug === s))
    .filter((p): p is BlogPost => p != null);
}
