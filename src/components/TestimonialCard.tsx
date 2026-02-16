import { FiStar } from "react-icons/fi";
import { Card } from "./Card";
import type { Testimonial } from "@/data/testimonials";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <Card as="article" className="h-full flex flex-col">
      <div className="mb-3 flex gap-0.5 text-accent" aria-hidden>
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <FiStar key={i} className="h-5 w-5 fill-current" />
        ))}
      </div>
      <p className="flex-1 text-foreground/90">{testimonial.content}</p>
      <footer className="mt-4 border-t border-border pt-3">
        <p className="font-semibold text-foreground">{testimonial.author}</p>
        <p className="text-sm text-muted">{testimonial.role}</p>
      </footer>
    </Card>
  );
}
