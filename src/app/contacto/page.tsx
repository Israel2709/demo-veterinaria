import type { Metadata } from "next";
import { FiMail, FiPhone, FiMapPin, FiClock } from "react-icons/fi";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { Card } from "@/components/Card";
import { ContactForm } from "./ContactForm";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contacta a Clínica Veterinaria VitalVet. Dirección, teléfono, horarios y formulario de contacto.",
};

export default function ContactoPage() {
  return (
    <>
      <section className="border-b border-border bg-card py-12 sm:py-16">
        <Container>
          <SectionHeader
            title="Contacto"
            subtitle="Escríbenos o visítanos. Estamos para ayudarte."
            centered
          />
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                Envíanos un mensaje
              </h2>
              <Card className="mt-4">
                <ContactForm />
              </Card>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                Datos de contacto
              </h2>
              <ul className="mt-4 space-y-4">
                <li className="flex items-start gap-3">
                  <FiMapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                  <span className="text-muted">{site.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <FiPhone className="h-5 w-5 shrink-0 text-primary" aria-hidden />
                  <a
                    href={`tel:${site.phone.replace(/\s/g, "")}`}
                    className="text-muted hover:text-primary focus-visible:ring-2 focus-visible:ring-primary rounded"
                  >
                    {site.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <FiMail className="h-5 w-5 shrink-0 text-primary" aria-hidden />
                  <a
                    href={`mailto:${site.email}`}
                    className="text-muted hover:text-primary focus-visible:ring-2 focus-visible:ring-primary rounded"
                  >
                    {site.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <FiClock className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                  <div className="text-muted">
                    <p>{site.schedule.weekdays}</p>
                    <p>{site.schedule.saturday}</p>
                    <p>{site.schedule.sunday}</p>
                  </div>
                </li>
              </ul>
              <div className="mt-8 rounded-xl border border-border bg-card p-6">
                <h3 className="font-semibold text-foreground">Mapa</h3>
                <div
                  className="mt-4 flex h-48 items-center justify-center rounded-lg bg-primary-light/20 text-muted dark:bg-primary-light/10"
                  aria-hidden
                >
                  Mapa placeholder — {site.address}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
