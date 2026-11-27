import { z } from "zod";
import { infrai } from "./infrai_client.js";

export const appointmentRequest = z.object({
  patientId: z.string().min(1), clinicianId: z.string().min(1), startsAt: z.string().datetime(), reminderOptIn: z.boolean()
});
export type AppointmentRequest = z.infer<typeof appointmentRequest>;

export function notificationFor(request: AppointmentRequest): "send" | "suppress" {
  return request.reminderOptIn ? "send" : "suppress";
}

export async function recordAppointment(request: unknown) {
  const appointment = appointmentRequest.parse(request);
  const decision = notificationFor(appointment);
  await infrai.metrics.report({ name: "appointments.created", value: 1, type: "counter", tags: { clinician_id: appointment.clinicianId, notification: decision } });
  return { appointment, notification: decision };
}

if (process.argv[1]?.endsWith("appointment_service.ts")) {
  const result = await recordAppointment({ patientId: "p-100", clinicianId: "c-7", startsAt: "2026-09-12T09:00:00.000Z", reminderOptIn: true });
  console.log(JSON.stringify(result));
}
