import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center py-20">
      <Container>
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground">404</h1>
          <p className="mt-2 text-muted">Página no encontrada.</p>
          <Button href="/" variant="primary" className="mt-6">
            Volver al inicio
          </Button>
        </div>
      </Container>
    </section>
  );
}
