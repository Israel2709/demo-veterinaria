"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactFormData } from "@/lib/validations/contact";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (_data: ContactFormData) => {
    await new Promise((r) => setTimeout(r, 600));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl border border-primary bg-primary-light/20 p-6 text-center dark:bg-primary-light/10"
      >
        <p className="font-semibold text-foreground">
          Recibimos tu mensaje correctamente.
        </p>
        <p className="mt-2 text-sm text-muted">
          Te responderemos a la brevedad al correo que nos indicaste.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label htmlFor="contact-name" className="block text-sm font-medium text-foreground">
          Nombre completo
        </label>
        <input
          id="contact-name"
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
        <label htmlFor="contact-email" className="block text-sm font-medium text-foreground">
          Correo electrónico
        </label>
        <input
          id="contact-email"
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
      <div>
        <label htmlFor="contact-phone" className="block text-sm font-medium text-foreground">
          Teléfono
        </label>
        <input
          id="contact-phone"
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
      <div>
        <label htmlFor="contact-petType" className="block text-sm font-medium text-foreground">
          Tipo de mascota
        </label>
        <input
          id="contact-petType"
          type="text"
          placeholder="Ej. perro, gato"
          {...register("petType")}
          className="mt-1 w-full rounded-lg border border-border bg-card px-4 py-2 text-foreground placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
        {errors.petType && (
          <p className="mt-1 text-sm text-accent" role="alert">
            {errors.petType.message}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="contact-reason" className="block text-sm font-medium text-foreground">
          Motivo de contacto
        </label>
        <select
          id="contact-reason"
          {...register("reason")}
          className="mt-1 w-full rounded-lg border border-border bg-card px-4 py-2 text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
        >
          <option value="">Selecciona...</option>
          <option value="consulta">Consulta general</option>
          <option value="vacunacion">Vacunación / desparasitación</option>
          <option value="urgencia">Urgencia</option>
          <option value="estetica">Estética / baño</option>
          <option value="cirugia">Cirugía</option>
          <option value="otro">Otro</option>
        </select>
        {errors.reason && (
          <p className="mt-1 text-sm text-accent" role="alert">
            {errors.reason.message}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-foreground">
          Mensaje
        </label>
        <textarea
          id="contact-message"
          rows={4}
          {...register("message")}
          className="mt-1 w-full rounded-lg border border-border bg-card px-4 py-2 text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
        {errors.message && (
          <p className="mt-1 text-sm text-accent" role="alert">
            {errors.message.message}
          </p>
        )}
      </div>
      <div className="flex items-start gap-2">
        <input
          id="contact-accept"
          type="checkbox"
          {...register("accept")}
          className="mt-1 h-4 w-4 rounded border-border text-primary focus:ring-primary"
        />
        <label htmlFor="contact-accept" className="text-sm text-muted">
          Acepto que mis datos sean utilizados para responder mi consulta (aviso
          de privacidad).
        </label>
      </div>
      {errors.accept && (
        <p className="text-sm text-accent" role="alert">
          {errors.accept.message}
        </p>
      )}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-primary px-4 py-3 font-medium text-white hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50"
      >
        {isSubmitting ? "Enviando..." : "Enviar mensaje"}
      </button>
    </form>
  );
}
