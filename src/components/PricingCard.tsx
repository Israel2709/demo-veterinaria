import { FiCheck } from "react-icons/fi";
import { Button } from "./Button";
import { Card } from "./Card";
import type { Plan } from "@/data/plans";

interface PricingCardProps {
  plan: Plan;
}

export function PricingCard({ plan }: PricingCardProps) {
  return (
    <Card
      as="article"
      className={`relative flex h-full flex-col ${
        plan.highlighted
          ? "ring-2 ring-primary shadow-lg dark:ring-primary"
          : ""
      }`}
    >
      {plan.highlighted && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-0.5 text-xs font-medium text-white">
          Recomendado
        </span>
      )}
      <h3 className="text-xl font-semibold text-foreground">{plan.name}</h3>
      <p className="mt-2 text-muted">{plan.description}</p>
      <p className="mt-4 text-2xl font-bold text-primary">{plan.priceFrom}</p>
      <ul className="mt-4 flex-1 space-y-2">
        {plan.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-foreground/90">
            <FiCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      {plan.note && (
        <p className="mt-3 text-xs text-muted">{plan.note}</p>
      )}
      <Button
        href="/agendar"
        variant={plan.highlighted ? "primary" : "outline"}
        className="mt-6 w-full"
      >
        Agendar cita
      </Button>
    </Card>
  );
}
