import * as z from "zod";

export const agendarSchema = z.object({
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  phone: z
    .string()
    .min(10, "Ingresa un teléfono válido")
    .regex(/^[0-9\s+()-]+$/, "Solo números y símbolos de teléfono"),
  email: z.string().email("Correo electrónico no válido"),
  petType: z.enum(["perro", "gato", "otro"], {
    message: "Selecciona el tipo de mascota",
  }),
  petAge: z.string().min(1, "Indica la edad aproximada"),
  service: z.string().min(1, "Selecciona un servicio"),
  preferredDate: z.string().min(1, "Elige una fecha preferida"),
  preferredTime: z.string().min(1, "Elige un horario preferido"),
  notes: z.string().optional(),
});

export type AgendarFormData = z.infer<typeof agendarSchema>;
