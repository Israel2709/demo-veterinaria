import type { Metadata } from "next";
import { FiHeart, FiTarget, FiZap } from "react-icons/fi";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { Card } from "@/components/Card";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Conoce la historia, misión y valores de Clínica Veterinaria VitalVet. Equipo dedicado al bienestar animal en CDMX.",
};

const values = [
  {
    icon: FiHeart,
    title: "Trato con respeto",
    description: "Cada mascota y cada dueño merecen atención amable y profesional.",
  },
  {
    icon: FiTarget,
    title: "Protocolos claros",
    description: "Seguimos buenas prácticas y te explicamos cada paso del proceso.",
  },
  {
    icon: FiZap,
    title: "Comunicación cercana",
    description: "Queremos que entiendas las opciones y que te sientas acompañado.",
  },
];

export default function NosotrosPage() {
  return (
    <>
      <section className="border-b border-border bg-card py-12 sm:py-16">
        <Container>
          <SectionHeader
            title="Nosotros"
            subtitle="Un poco de nuestra historia y de lo que nos mueve."
            centered
          />
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold text-foreground">
              Nuestra historia
            </h2>
            <p className="mt-4 text-muted">
              VitalVet nació con la idea de ofrecer en un solo lugar atención
              clínica de calidad, comunicación clara con los dueños y un ambiente
              donde las mascotas se sientan seguras. Creemos que el cuidado
              veterinario debe combinar conocimiento técnico con un trato humano
              tanto para el animal como para quien lo acompaña.
            </p>
            <p className="mt-4 text-muted">
              Trabajamos con protocolos definidos en consulta, cirugía,
              vacunación y diagnóstico, y damos seguimiento para que no te
              quedes con dudas después de cada visita.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-card py-16 sm:py-20">
        <Container>
          <SectionHeader
            title="Misión y valores"
            subtitle="Lo que nos guía en el día a día."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <Card key={v.title} as="article">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-light text-primary dark:bg-primary-light dark:text-primary">
                    <Icon className="h-6 w-6" aria-hidden />
                  </div>
                  <h3 className="mt-4 font-semibold text-foreground">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{v.description}</p>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeader
            title="Nuestro enfoque"
            subtitle="Protocolos y bienestar animal."
          />
          <div className="mx-auto mt-12 max-w-3xl space-y-6">
            <Card>
              <h3 className="font-semibold text-foreground">
                Protocolos de atención
              </h3>
              <p className="mt-2 text-muted">
                Utilizamos protocolos basados en buenas prácticas para consulta,
                cirugía, vacunación y estudios de laboratorio. Así podemos
                ofrecer un servicio consistente y seguro, y explicarte con claridad
                qué hacemos en cada paso.
              </p>
            </Card>
            <Card>
              <h3 className="font-semibold text-foreground">
                Bienestar animal
              </h3>
              <p className="mt-2 text-muted">
                Nos importa que tu mascota esté lo más tranquila posible durante
                la visita. Manejo suave, ambiente ordenado y explicaciones para ti
                forman parte de nuestro día a día. Si tu mascota es nerviosa o
                requiere cuidados especiales, lo tomamos en cuenta.
              </p>
            </Card>
          </div>
          <div className="mt-12 flex justify-center">
            <Button href="/contacto" variant="primary">
              Contactar
            </Button>
          </div>
        </Container>
      </section>

      <section className="bg-card py-16 sm:py-20">
        <Container>
          <div className="mx-auto flex max-w-2xl flex-col items-center rounded-2xl border border-border bg-gradient-to-br from-primary/5 to-accent/5 p-8 text-center sm:p-12">
            <h2 className="text-2xl font-bold text-foreground">
              ¿Quieres conocernos?
            </h2>
            <p className="mt-3 text-muted">
              Visítanos o escríbenos. Estamos para atenderte a ti y a tu mascota.
            </p>
            <Button href="/contacto" variant="primary" className="mt-6">
              Ir a contacto
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
