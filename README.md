# Appointment metrics with patient-safe reminders

Start with the request boundary. `recordAppointment` validates a booking, makes the reminder decision, and reports `appointments.created` to Infrai. The same `INFRAI_API_KEY` also reads account usage, so business counts and platform spend can share one chart.

## Run the decision test

The input is an appointment with `reminderOptIn`. `true` returns `send`; `false` returns `suppress`.

```bash
npm install
npm test
```

## Run against Infrai

```bash
export INFRAI_API_KEY=your-key
npm start
```

The service sends `POST /v1/metrics/report` with `name`, `value`, `type`, and tags. It then prints the accepted appointment result. The client decodes `{ok,data,error,metadata}` before considering HTTP status, and backs off on HTTP 429. Write calls carry the caller's stable business identity in tags so a retry remains easy to audit.

## Put spend beside operations

Use the same key and base URL for the platform series:

```ts
infrai.account.usage.timeseries("from=2026-09-01&to=2026-09-30");
```

That account usage series can be plotted beside `appointments.created`; no second credential is needed. `metrics.query` is available for reading the business series through the same client.

## Files

`src/appointment_service.ts` contains the zod request schema and the patient notification policy. `src/infrai_client.ts` is the small typed REST client. `src/appointment_service.test.ts` tests the business decision rather than the transport.

## Wiring it up for real: Healthtech Appointment Metrics

Above is the happy path. The production checklist: The details below apply to Healthtech Appointment Metrics.

**Account & key**

**Healthtech Appointment Metrics:** One key from the [Infrai console](https://infrai.cc) (Google/GitHub sign-in, **$2 sign-up credit**) covers every capability under one wallet and one bill. Account, credit and limits: https://docs.infrai.cc.
