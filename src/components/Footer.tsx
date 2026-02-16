import Link from "next/link";
import { FiMail, FiPhone, FiMapPin, FiClock } from "react-icons/fi";
import { Container } from "./Container";
import { site } from "@/data/site";

const footerLinks = [
  { href: "/servicios", label: "Servicios" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/blog", label: "Blog" },
  { href: "/contacto", label: "Contacto" },
  { href: "/agendar", label: "Agendar cita" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-card text-card-foreground">
      <Container className="py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              {site.name}
            </h3>
            <p className="mt-2 text-sm text-muted">{site.slogan}</p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground">Enlaces</h4>
            <ul className="mt-3 space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted hover:text-primary focus-visible:ring-2 focus-visible:ring-primary rounded"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground">Contacto</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li className="flex items-center gap-2">
                <FiMapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                {site.address}
              </li>
              <li>
                <a
                  href={`tel:${site.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-2 hover:text-primary focus-visible:ring-2 focus-visible:ring-primary rounded"
                >
                  <FiPhone className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2 hover:text-primary focus-visible:ring-2 focus-visible:ring-primary rounded"
                >
                  <FiMail className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                  {site.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground">Horario</h4>
            <ul className="mt-3 space-y-1 text-sm text-muted">
              <li className="flex items-center gap-2">
                <FiClock className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                {site.schedule.weekdays}
              </li>
              <li className="pl-6">{site.schedule.saturday}</li>
              <li className="pl-6">{site.schedule.sunday}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} {site.name}. Demostración.
          </p>
          <div className="flex gap-6">
            <a
              href={site.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-primary focus-visible:ring-2 focus-visible:ring-primary rounded"
              aria-label="Facebook"
            >
              Facebook
            </a>
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-primary focus-visible:ring-2 focus-visible:ring-primary rounded"
              aria-label="Instagram"
            >
              Instagram
            </a>
            <a
              href={site.social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-primary focus-visible:ring-2 focus-visible:ring-primary rounded"
              aria-label="Twitter"
            >
              Twitter
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
