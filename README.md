# OmniScope AI

**Predicting Scope 3 emissions today for a cleaner tomorrow.**

A one-page investor pitch website for OmniScope AI, a climate-tech startup concept that helps manufacturers and exporters estimate Scope 3 greenhouse gas emissions.

**Course:** Innovation & Entrepreneurship, Assignment 1 of 3 (Innovation Pitch Landing Page)
**Author:** Uzair Khan
**Instructor:** Sir Ali Masood
**University:** University of Management and Technology (UMT)

## Problem
Industrial greenhouse gas emissions, mainly CO₂, trap heat in the atmosphere and contribute to climate change, global warming, melting glaciers and floods. Scope 3 emissions are indirect value-chain emissions (upstream and downstream) and are the hardest category for companies to measure.

## Solution
OmniScope AI proposes a regression model trained on an existing emissions dataset. After training and testing, users would enter input values and receive a predicted emission value. Values above a configured threshold are flagged as a risk to SDGs 9, 12 and 13.

## Features
- Hero section with startup name, promise and call-to-action
- "How? Why? What?" questions behind the idea
- 3-I panels (Idea, Implementation, Impact) with a measurable project target
- Illustrative emissions predictor with input validation
- Accessible tabbed selector for the four innovation types (placed under Disruptive)
- Founder profile (Entrepreneur)
- Revenue model diagram: subscriptions, per-report fees, API licensing
- Validated waitlist form with loading, success and error states
- Responsive layout for phone, tablet and laptop

## Project structure
```
omniscope-landing/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Run locally
No build step or dependencies. Open `index.html` in any modern browser.

## Deploy
Push the folder to a GitHub repository, then enable **Settings → Pages**, choose the `main` branch and root folder.

## Configuration
`script.js` contains a `CONFIG` object:

| Key | Purpose |
|---|---|
| `predictEndpoint` | POST `{production_tonnes, energy_mwh, export_distance_km}`, expects `{predicted_tco2e}` |
| `waitlistEndpoint` | POST `{name, email, role}`, any 2xx response counts as success |
| `demoThresholdTCO2e` | Demo warning threshold (arbitrary, not a scientific limit) |

## Limitations
- The predictor uses a placeholder formula, not a trained or validated model.
- Both endpoints are empty by default, so the waitlist runs in demo mode and stores nothing.
- Revenue streams are planned; no pricing is set and there are no customers yet.

## Links
- Repository: _add link_
- Live site: _add link_
- Demo video (2 min): _add link_
