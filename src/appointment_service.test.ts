import assert from "node:assert/strict";
import { notificationFor } from "./appointment_service.js";

const base = { patientId: "p-1", clinicianId: "c-1", startsAt: "2026-09-12T09:00:00.000Z" };
assert.equal(notificationFor({ ...base, reminderOptIn: true }), "send");
assert.equal(notificationFor({ ...base, reminderOptIn: false }), "suppress");
console.log("notification policy: send only for opted-in patients");
