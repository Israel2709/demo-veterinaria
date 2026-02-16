import type { Metadata } from "next";
import { FiCheck } from "react-icons/fi";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { Card } from "@/components/Card";
import { services, processSteps } from "@/data/services";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Consulta general, vacunación, urgencias, estética, cirugía y laboratorio. Conoce nuestros servicios veterinarios para perros y gatos.",
};

export default function ServiciosPage() {
  return (
    <>
      <section className="border-b border-border bg-card py-12 sm:py-16">
        <Container>
          <SectionHeader
            title="Nuestros servicios"
            subtitle="Atención integral para perros y gatos con protocolos claros y seguimiento."
            centered
          />
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <Card key={s.id} as="article" className="flex flex-col">
                  <div className="flex items-start gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary dark:bg-primary-light dark:text-primary">
                      <Icon className="h-7 w-7" aria-hidden />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h2 className="text-xl font-semibold text-foreground">
                        {s.title}
                      </h2>
                      <p className="mt-2 text-muted">{s.description}</p>
                    </div>
                  </div>
                  <div className="mt-6 border-t border-border pt-4">
                    <h3 className="text-sm font-semibold text-foreground">
                      Qué incluye
                    </h3>
                    <ul className="mt-2 space-y-1">
                      {s.includes.map((inc, i) => (
                        <li
                          key={i}
                          className="flex items-center gap-2 text-sm text-muted"
                        >
                          <FiCheck className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                          {inc}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-card py-16 sm:py-20">
        <Container>
          <SectionHeader
            title="Proceso de atención"
            subtitle="Así trabajamos contigo y con tu mascota."
          />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {processSteps.map((step) => (
              <div key={step.step} className="text-center">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-bold text-white">
                  {step.step}
                </span>
                <h3 className="mt-4 font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{step.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button href="/agendar" variant="primary">
              Agendar cita
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
