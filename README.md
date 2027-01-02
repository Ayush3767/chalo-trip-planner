# Chalo

A budget-first trip planner for India.

Live: **https://ayush3767.github.io/chalo-trip-planner/**

Pick up to three places, how you are getting there, how many of you and how long. Chalo returns a day by day plan, the food worth eating, and the whole bill before you book anything.

## What it does

- 150 destinations, 896 places and 588 dishes, covering every state and union territory
- Bus, train, flight or car, priced return from Bengaluru
- Train fares from the Indian Railways fare table, car from fuel at the state rate plus tolls, both shown with the route and the sum behind them
- Flight is disabled for towns with no airport, and says which airport is nearest
- A real budget engine: road distance from coordinates, per person or per vehicle for car, stay and food rates by city tier and travel style, a 7% buffer
- Where to stay: named areas with price bands, opened from the beds line
- A cost breakdown, a four way transport comparison, and three computed ways to spend less
- Every plan is a shareable link, since the whole state lives in the URL

## How the budget works

```
distance  = mapped driving distance between the two places, in km
train     = Indian Railways Mail/Express fare table in force from 26 Dec 2025:
            basic fare for the distance, plus the reservation fee, the superfast
            charge, and 5% GST on AC classes, rounded up to the next Rs 5
car       = km / 15 km per litre x petrol at the state rate on 2 Jan 2027,
            plus national highway tolls at Rs 1.05 a km, split across the group
bus       = Rs 1.4 to Rs 2.9 a km, the range KSRTC and private sleepers charge
flight    = Rs 1,700 base plus Rs 2.4 to Rs 3.8 a km, economy three weeks out
stay      = nights x city tier x style rate x beds or rooms
            shoestring: a dorm bed each. balanced and comfy: rooms for two
food      = days x city tier x style rate x people
local     = days x city tier x style rate x people (autos, buses, scooters)
entries   = ticket prices of the places in the plan x people
buffer    = 7% of the lot
```

Train and car are calculated from published fares and real distances. Bus and flight are estimates from real fare ranges. None of them are live prices, and nothing is booked or held. Rail distance is taken from the road distance.

## Run it

Open `index.html` in a browser, keeping `data.js` beside it. There is no build step, no server, no API key and no tracking.

```
python3 -m http.server 8000   # or just double click the file
```

## Built with

Vanilla HTML, CSS and JavaScript, with the destination data in `data.js` and the page and fares in `index.html`. Fraunces, Instrument Sans and JetBrains Mono are embedded as woff2, so the page works offline.

`?d=hampi,goa&m=bus&p=2&n=5&s=shoestring` preloads a plan.
