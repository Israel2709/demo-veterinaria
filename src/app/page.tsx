import Link from "next/link";
import { FiCheck } from "react-icons/fi";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { Card } from "@/components/Card";
import { TestimonialCard } from "@/components/TestimonialCard";
import { PricingCard } from "@/components/PricingCard";
import { FAQAccordion } from "@/components/FAQAccordion";
import { site } from "@/data/site";
import { services } from "@/data/services";
import { testimonials } from "@/data/testimonials";
import { plans } from "@/data/plans";
import { team } from "@/data/team";
import { faqs } from "@/data/faq";

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[32rem] overflow-hidden py-20 sm:py-28">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat md:hidden"
          style={{ backgroundImage: "url('/hero-mobile.png')" }}
        />
        <div
          className="absolute inset-0 hidden bg-cover bg-center bg-no-repeat md:block"
          style={{ backgroundImage: "url('/hero-desktop.png')" }}
        />
        <div className="absolute inset-0 bg-black/50" aria-hidden />
        <div className="relative z-10">
          <Container>
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                {site.name}
              </h1>
              <p className="mt-4 text-xl text-white/90">{site.slogan}</p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Button href="/agendar" variant="primary" className="min-w-[160px]">
                  Agendar cita
                </Button>
                <Button href="/servicios" variant="outline" className="min-w-[160px] border-white text-white hover:bg-white/20">
                  Ver servicios
                </Button>
              </div>
              <div className="mt-16 grid gap-4 sm:grid-cols-3">
                {site.heroTrust.map((item, i) => (
                  <Card key={i} className="text-center bg-white/95 dark:bg-card/95 backdrop-blur-sm">
                    <p className="font-semibold text-foreground">{item.label}</p>
                    <p className="mt-1 text-sm text-muted">{item.description}</p>
                  </Card>
                ))}
              </div>
            </div>
          </Container>
        </div>
      </section>

      <section className="py-16 sm:py-20" id="servicios-destacados">
        <Container>
          <SectionHeader
            title="Servicios destacados"
            subtitle="Atención integral para perros y gatos en un ambiente seguro y profesional."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <Card key={s.id} as="article" className="flex flex-col">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-light text-primary dark:bg-primary-light dark:text-primary">
                    <Icon className="h-6 w-6" aria-hidden />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">
                    {s.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-muted">{s.description}</p>
                  <ul className="mt-4 space-y-1 text-sm text-foreground/80">
                    {s.includes.slice(0, 2).map((inc, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <FiCheck className="h-4 w-4 text-primary" aria-hidden />
                        {inc}
                      </li>
                    ))}
                  </ul>
                  <Button
                    href="/servicios"
                    variant="ghost"
                    className="mt-4 self-start"
                  >
                    Ver más
                  </Button>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-card py-16 sm:py-20">
        <Container>
          <SectionHeader
            title="Por qué VitalVet"
            subtitle="Nos importa el bienestar de tu mascota y tu tranquilidad."
          />
          <ul className="mx-auto mt-12 max-w-2xl space-y-4">
            {site.whyUs.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-medium text-white">
                  {i + 1}
                </span>
                <span className="text-foreground/90">{item}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeader
            title="Lo que dicen nuestros clientes"
            subtitle="Experiencias de dueños que confían en nosotros."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.slice(0, 3).map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-card py-16 sm:py-20">
        <Container>
          <SectionHeader
            title="Planes y paquetes"
            subtitle="Opciones para distintas etapas y necesidades."
          />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {plans.map((plan) => (
              <PricingCard key={plan.id} plan={plan} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeader
            title="Nuestro equipo"
            subtitle="Profesionales dedicados al cuidado de tu mascota."
          />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <Card key={member.id} as="article" className="text-center">
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-primary-light text-2xl font-bold text-primary dark:bg-primary-light dark:text-primary">
                  {member.name.charAt(0)}
                </div>
                <h3 className="mt-4 font-semibold text-foreground">
                  {member.name}
                </h3>
                <p className="text-sm text-primary">{member.role}</p>
                <p className="mt-2 text-sm text-muted">{member.bio}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-card py-16 sm:py-20">
        <Container>
          <SectionHeader
            title="Preguntas frecuentes"
            subtitle="Resolvemos dudas comunes sobre nuestra atención."
          />
          <div className="mx-auto mt-12 max-w-3xl">
            <FAQAccordion items={faqs} />
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-2xl rounded-2xl border border-border bg-gradient-to-br from-primary/10 to-accent/10 p-8 text-center sm:p-12">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
              ¿Listo para agendar?
            </h2>
            <p className="mt-3 text-muted">
              Reserva tu cita y cuida la salud de tu mascota con nosotros.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Button href="/agendar" variant="primary">
                Agendar cita
              </Button>
              <Button href="/contacto" variant="outline">
                Contactar
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "VeterinaryCare",
            name: site.name,
            description: site.slogan,
            url: "https://vitalvet.demo",
            telephone: site.phone,
            email: site.email,
            address: {
              "@type": "PostalAddress",
              streetAddress: site.address,
              addressLocality: "Ciudad de México",
              addressCountry: "MX",
            },
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                opens: "09:00",
                closes: "19:00",
              },
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: "Saturday",
                opens: "10:00",
                closes: "15:00",
              },
            ],
          }),
        }}
      />
    </>
  );
}
