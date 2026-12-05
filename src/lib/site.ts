// Single source of truth for event details and environment config.
// Change the screening details here and every component picks them up.

export const site = {
  title: "Àsótèlè-Àlèjó",
  subtitle: "Prophecies of a Stranger",
  presenter: "Mimites",
  tagline:
    "A stranger arrives with a prophecy no one asked for. Be in the room when the drums begin.",

  screening: {
    // Lagos time (UTC+1). Drives the countdown.
    startsAt: "2026-12-18T16:00:00+01:00",
    dateLabel: "18 December 2026",
    dayLabel: "Friday, 18 December 2026",
    timeLabel: "4:00 PM",
    venueName: "Youth Church Auditorium",
    venueAddress:
      "George Avenue by NDDC Road, Off Egbelu-Ogbogoro Road, Rumuolumeni, Port Harcourt",
    mapsUrl: "https://maps.app.goo.gl/c8vVBUhhaVjCwyx46",
  },

  // Registration requests (POST /api/v1/users)
  apiBaseUrl: (process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000").replace(/\/$/, ""),
  // QR code downloads (GET /api/v1/qr/{id}.png)
  qrBaseUrl: (process.env.NEXT_PUBLIC_QR_BASE_URL || "https://events.juniordev.net").replace(/\/$/, ""),

  trailer: {
    youtubeId: process.env.NEXT_PUBLIC_TRAILER_YOUTUBE_ID || "",
    src: process.env.NEXT_PUBLIC_TRAILER_SRC || "",
  },
} as const;
