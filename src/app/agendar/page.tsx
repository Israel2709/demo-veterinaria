import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { Card } from "@/components/Card";
import { AgendarForm } from "./AgendarForm";

export const metadata: Metadata = {
  title: "Agendar cita",
  description:
    "Solicita tu cita en Clínica Veterinaria VitalVet. Elige servicio, fecha y horario preferido.",
};

export default function AgendarPage() {
  return (
    <>
      <section className="border-b border-border bg-card py-12 sm:py-16">
        <Container>
          <SectionHeader
            title="Agendar cita"
            subtitle="Completa el formulario y te contactaremos para confirmar."
            centered
          />
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-2xl">
            <Card>
              <AgendarForm />
            </Card>
          </div>
        </Container>
      </section>
    </>
  );
}
