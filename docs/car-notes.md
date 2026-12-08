# "Why this car" notes

`car-notes.json` holds the 2–3 sentence note shown on a vehicle page, keyed by VIN.
A note is shown only when a person at the dealership has approved it:

```json
{
  "1C4JJXP69PW556447": {
    "note": "One-owner 4xe with the 20-inch wheels and the 3-piece hard top...",
    "approvedBy": "Jane Doe, used-car manager",
    "approvedOn": "2026-12-09"
  }
}
```

AI drafts are fine as a starting point, but `approvedBy` must be a real person who checked the car.
Notes for sold cars can stay; they are ignored once the VIN leaves the feed.
