"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { agendarSchema, type AgendarFormData } from "@/lib/validations/agendar";
import { services } from "@/data/services";

const STORAGE_KEY = "vitalvet-last-booking";

function loadLastBooking(): AgendarFormData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as AgendarFormData;
    return agendarSchema.safeParse(data).success ? data : null;
  } catch {
    return null;
  }
}

function saveBooking(data: AgendarFormData) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore
  }
}

const timeSlots = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
];

export function AgendarForm() {
  const [submitted, setSubmitted] = useState<AgendarFormData | null>(null);
  const [lastBooking, setLastBooking] = useState<AgendarFormData | null>(null);

  useEffect(() => {
    setLastBooking(loadLastBooking());
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AgendarFormData>({
    resolver: zodResolver(agendarSchema),
  });

  useEffect(() => {
    if (lastBooking) reset(lastBooking);
  }, [lastBooking, reset]);

  const onSubmit = async (data: AgendarFormData) => {
    await new Promise((r) => setTimeout(r, 600));
    saveBooking(data);
    setSubmitted(data);
  };

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl border border-primary bg-primary-light/20 p-6 dark:bg-primary-light/10"
      >
        <h2 className="text-lg font-semibold text-foreground">
          Solicitud recibida
        </h2>
        <p className="mt-2 text-sm text-muted">
          Te contactaremos para confirmar tu cita.
        </p>
        <dl className="mt-4 space-y-2 text-sm">
          <div>
            <dt className="font-medium text-foreground">Nombre</dt>
            <dd className="text-muted">{submitted.name}</dd>
          </div>
          <div>
            <dt className="font-medium text-foreground">Servicio</dt>
            <dd className="text-muted">
              {services.find((s) => s.id === submitted.service)?.title ??
                submitted.service}
            </dd>
          </div>
          <div>
            <dt className="font-medium text-foreground">Fecha preferida</dt>
            <dd className="text-muted">
              {new Date(submitted.preferredDate + "T12:00:00").toLocaleDateString(
                "es-MX",
                { weekday: "long", year: "numeric", month: "long", day: "numeric" }
              )}
            </dd>
          </div>
          <div>
            <dt className="font-medium text-foreground">Horario preferido</dt>
            <dd className="text-muted">{submitted.preferredTime}</dd>
          </div>
        </dl>
        <p className="mt-4 text-sm text-muted">
          Puedes agregar este recordatorio a tu calendario manualmente.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {lastBooking && (
        <p className="rounded-lg bg-primary-light/20 px-4 py-2 text-sm text-muted dark:bg-primary-light/10">
          Mostrando tu última solicitud guardada. Puedes editarla y enviar de
          nuevo.
        </p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="agendar-name" className="block text-sm font-medium text-foreground">
            Nombre completo
          </label>
          <input
            id="agendar-name"
            type="text"
            {...register("name")}
            className="mt-1 w-full rounded-lg border border-border bg-card px-4 py-2 text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
            autoComplete="name"
          />
          {errors.name && (
            <p className="mt-1 text-sm text-accent" role="alert">
              {errors.name.message}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="agendar-phone" className="block text-sm font-medium text-foreground">
            Teléfono
          </label>
          <input
            id="agendar-phone"
            type="tel"
            {...register("phone")}
            className="mt-1 w-full rounded-lg border border-border bg-card px-4 py-2 text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
            autoComplete="tel"
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-accent" role="alert">
              {errors.phone.message}
            </p>
          )}
        </div>
      </div>
      <div>
        <label htmlFor="agendar-email" className="block text-sm font-medium text-foreground">
          Correo electrónico
        </label>
        <input
          id="agendar-email"
          type="email"
          {...register("email")}
          className="mt-1 w-full rounded-lg border border-border bg-card px-4 py-2 text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
          autoComplete="email"
        />
        {errors.email && (
          <p className="mt-1 text-sm text-accent" role="alert">
            {errors.email.message}
          </p>
        )}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="agendar-petType" className="block text-sm font-medium text-foreground">
            Tipo de mascota
          </label>
          <select
            id="agendar-petType"
            {...register("petType")}
            className="mt-1 w-full rounded-lg border border-border bg-card px-4 py-2 text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
          >
            <option value="">Selecciona...</option>
            <option value="perro">Perro</option>
            <option value="gato">Gato</option>
            <option value="otro">Otro</option>
          </select>
          {errors.petType && (
            <p className="mt-1 text-sm text-accent" role="alert">
              {errors.petType.message}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="agendar-petAge" className="block text-sm font-medium text-foreground">
            Edad aproximada
          </label>
          <input
            id="agendar-petAge"
            type="text"
            placeholder="Ej. 2 años, 6 meses"
            {...register("petAge")}
            className="mt-1 w-full rounded-lg border border-border bg-card px-4 py-2 text-foreground placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
          {errors.petAge && (
            <p className="mt-1 text-sm text-accent" role="alert">
              {errors.petAge.message}
            </p>
          )}
        </div>
      </div>
      <div>
        <label htmlFor="agendar-service" className="block text-sm font-medium text-foreground">
          Servicio requerido
        </label>
        <select
          id="agendar-service"
          {...register("service")}
          className="mt-1 w-full rounded-lg border border-border bg-card px-4 py-2 text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
        >
          <option value="">Selecciona...</option>
          {services.map((s) => (
            <option key={s.id} value={s.id}>
              {s.title}
            </option>
          ))}
        </select>
        {errors.service && (
          <p className="mt-1 text-sm text-accent" role="alert">
            {errors.service.message}
          </p>
        )}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="agendar-date" className="block text-sm font-medium text-foreground">
            Fecha preferida
          </label>
          <input
            id="agendar-date"
            type="date"
            {...register("preferredDate")}
            className="mt-1 w-full rounded-lg border border-border bg-card px-4 py-2 text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
          {errors.preferredDate && (
            <p className="mt-1 text-sm text-accent" role="alert">
              {errors.preferredDate.message}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="agendar-time" className="block text-sm font-medium text-foreground">
            Horario preferido
          </label>
          <select
            id="agendar-time"
            {...register("preferredTime")}
            className="mt-1 w-full rounded-lg border border-border bg-card px-4 py-2 text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
          >
            <option value="">Selecciona...</option>
            {timeSlots.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errors.preferredTime && (
            <p className="mt-1 text-sm text-accent" role="alert">
              {errors.preferredTime.message}
            </p>
          )}
        </div>
      </div>
      <div>
        <label htmlFor="agendar-notes" className="block text-sm font-medium text-foreground">
          Notas (opcional)
        </label>
        <textarea
          id="agendar-notes"
          rows={3}
          {...register("notes")}
          className="mt-1 w-full rounded-lg border border-border bg-card px-4 py-2 text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
          placeholder="Algo que debamos saber sobre tu mascota..."
        />
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-primary px-4 py-3 font-medium text-white hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50"
      >
        {isSubmitting ? "Enviando..." : "Solicitar cita"}
      </button>
    </form>
  );
}
