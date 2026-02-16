import * as z from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  email: z.string().email("Correo electrónico no válido"),
  phone: z
    .string()
    .min(10, "Ingresa un teléfono válido")
    .regex(/^[0-9\s+()-]+$/, "Solo números y símbolos de teléfono"),
  petType: z.string().min(1, "Indica el tipo de mascota"),
  reason: z.string().min(1, "Indica el motivo de contacto"),
  message: z.string().min(10, "El mensaje debe tener al menos 10 caracteres"),
  accept: z.literal(true, {
    message: "Debes aceptar el aviso de privacidad",
  }),
});

export type ContactFormData = z.infer<typeof contactSchema>;
