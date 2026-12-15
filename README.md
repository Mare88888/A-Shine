# A-Shine

Live site: [ashine.si](https://ashine.si)

A-Shine is a mobile car-detailing business in Malečnik, near Maribor. This repository is the public website. A customer can read the offer in Slovenian or English, see the service area, and book a time. Slovenian is the default. English lives at `/en`.

The site does not store appointments. It asks a separate booking API which days are free, then sends the request. The owner manages the calendar in a separate admin app.

| Part | Role | Runs on |
| --- | --- | --- |
| This website | Marketing page and booking form | Vercel, [ashine.si](https://ashine.si) |
| Booking API | Java 21 and Spring Boot. Calendar, Postgres, and email | Railway, [api.ashine.si](https://api.ashine.si) |
| Admin | The owner's day, week, history, and settings | Vercel, [ashine-admin.vercel.app](https://ashine-admin.vercel.app) |

## How a booking works

1. The customer picks a service. The page loads which days can be booked.
2. They pick a day, then a start time. Sunday is closed. A full or blocked day cannot be chosen.
3. **We come to you** asks for a street address. A visit at the studio does not.
4. Submit stores the appointment as pending. The owner and the customer get an email. The day before a pending or confirmed job, the customer gets one reminder.
5. The same appointment shows up in the admin, where it can be confirmed, moved, marked done, or cancelled. History keeps it until the API deletes it, 24 months later. Export a CSV from History if a copy is needed sooner.

Hours are Monday to Saturday, 08:00–18:00, in Maribor local time. The database uses the `Europe/Ljubljana` zone, which is the zone id for all of Slovenia.

## The public site

One page. Slovenian by default, with English one click away.

**Hero.** The offer, and a direct path to book or to the packages.

![Homepage hero](docs/screenshots/hero.png)

**About.** Who does the work, and the training behind it.

![About section with certificate](docs/screenshots/about.png)

**Before and after.** Real results from the gallery.

![Before and after gallery](docs/screenshots/gallery.png)

**Prices.** Three detailing packages, from a quick detail to a showroom finish. Individual services sit on the other tab.

![Pricing packages](docs/screenshots/pricing.png)

**Where the work happens.** A map of the service area around Malečnik, with the travel bands.

![Service area map](docs/screenshots/map.png)

**Reviews.** Pulled from Google, with a written fallback if that request fails.

![Google reviews](docs/screenshots/reviews.png)

**Booking.** Name, service, place, and a calendar that only offers days the API says are free. The privacy policy is linked on the submit button.

![Booking form](docs/screenshots/booking.png)

![Booking submit and footer](docs/screenshots/booking-submit.png)

## What the owner sees

These are the live admin screens. The public form is the front door. This is the tool behind it.

**Today.** The next job, or a clear day.

![Today view with no jobs left](docs/screenshots/today.png)

**Week.** Pending requests sit on the calendar in Maribor time. Empty space can be blocked.

![Week calendar with one pending booking](docs/screenshots/calendar.png)

**Appointments.** Filter by date and status, then open a row.

![Appointments list filtered to pending](docs/screenshots/appointments.png)

**One booking.** Confirm, mark done, cancel, or move the start time.

![Appointment detail with confirm, done, and cancel](docs/screenshots/appointment.png)

**History.** Pending, confirmed, done, and cancelled, with a CSV export. Rows are deleted after 24 months.

![History of two bookings](docs/screenshots/history.png)

**Blocked time.** Vacation or travel. Those ranges cannot be booked.

![Blocked time, empty](docs/screenshots/blocked-time.png)

**Settings.** Invite another admin, set the gap after each job, and change how long each service takes.

![Settings with invite, buffer, and service durations](docs/screenshots/settings.png)

## Stack

This website:

- Next.js 15 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- next-intl
- Framer Motion
- Google Maps for the service area, Google Places for reviews

The booking API is a separate service, written in Java 21 with Spring Boot, backed by PostgreSQL. The admin app is Next.js.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Set `NEXT_PUBLIC_BOOKING_API_URL` to the booking API. Locally that is `http://localhost:8080`.

```bash
npm run build
npm start
```

More detail is in [DOCUMENTATION.md](./DOCUMENTATION.md). Deploy steps are in [DEPLOYMENT.md](./DEPLOYMENT.md). Colours and type are in [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md). Motion is in [ANIMATIONS.md](./ANIMATIONS.md).
