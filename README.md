# Chalo

A budget-first trip planner for India.

Live: **https://ayush3767.github.io/chalo-trip-planner/**

Pick up to three places, how you are getting there, how many of you and how long. Chalo returns a day by day plan, the food worth eating, and the whole bill before you book anything.

## What it does

- 12 destinations, 95 places and 60 dishes, written by hand
- Bus, train, flight or car, priced return from Bengaluru
- Flight is disabled for towns with no airport, and says which airport is nearest
- A real budget engine: road distance from coordinates, per person or per vehicle for car, stay and food rates by city tier and travel style, a 7% buffer
- Where to stay: named areas with price bands, opened from the beds line
- A cost breakdown, a four way transport comparison, and three computed ways to spend less
- Every plan is a shareable link, since the whole state lives in the URL

## How the budget works

```
distance  = haversine(origin, place) x 1.3 (road factor)
transport = fare per km x distance x people, return, with a floor per leg
            car is priced per vehicle, then split across the group
stay      = nights x city tier x style rate x beds or rooms
            shoestring: a dorm bed each. balanced and comfy: rooms for two
food      = days x city tier x style rate x people
local     = days x city tier x style rate x people (autos, buses, scooters)
entries   = ticket prices of the places in the plan x people
buffer    = 7% of the lot
```

Prices are 2026 ballparks, not live fares. Distances are estimates. Nothing is booked or held.

## Run it

Open `index.html` in a browser. There is no build step, no server, no API key and no tracking.

```
python3 -m http.server 8000   # or just double click the file
```

## Built with

Vanilla HTML, CSS and JavaScript in one file. Fraunces, Instrument Sans and JetBrains Mono are embedded as woff2, so the page works offline.

`?d=hampi,goa&m=bus&p=2&n=5&s=shoestring` preloads a plan.
