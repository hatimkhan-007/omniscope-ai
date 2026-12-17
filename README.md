# OmniScope AI

**Predicting Scope 3 emissions today for a cleaner tomorrow.**

OmniScope AI is a climate-tech solution concept designed to help manufacturers and exporters estimate, analyze, and monitor their Scope 3 greenhouse gas emissions. By leveraging machine learning, the platform aims to turn complex emissions data into actionable insights that support sustainable industrial practices.

## The Problem

Industrial activities and global supply chains contribute significantly to greenhouse gas emissions. While companies increasingly recognize the importance of sustainability, measuring indirect emissions across their value chains remains challenging.

Scope 3 emissions cover indirect emissions from upstream and downstream activities, making them particularly difficult for organizations to track and manage.

## Our Solution

OmniScope AI proposes an AI-powered emissions prediction platform that uses a regression-based machine learning model to estimate Scope 3 emissions.

Users can provide relevant operational and supply-chain data to receive estimated emissions values. The platform aims to identify potential emission risks and support better decision-making aligned with UN Sustainable Development Goals 9, 12, and 13.

## Key Features

- **Startup Landing Page:** Introduces the platform, its vision, and its value proposition.
- **Problem & Solution:** Explains the environmental challenge and the proposed approach.
- **Innovation Framework:** Presents the Idea, Implementation, and Impact of the solution.
- **Emissions Predictor:** Interactive demonstration for estimating emissions using user-provided inputs.
- **Innovation Types:** Interactive exploration of four types of innovation.
- **Founder Profile:** Introduces the entrepreneur behind the concept.
- **Revenue Model:** Illustrates potential revenue streams, including subscriptions, per-report fees, and API licensing.
- **Waitlist Form:** Includes input validation and loading, success, and error states.
- **Responsive Design:** Optimized for mobile, tablet, and desktop screens.

## Technology Stack

- HTML5
- CSS3
- JavaScript
- Machine Learning (Proposed Regression Model)

## Project Structure

```text
omniscope-ai/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Getting Started

### Run Locally

No installation, build tools, or additional dependencies are required.

1. Clone the repository:

   ```bash
   git clone YOUR_REPOSITORY_URL
   ```

2. Navigate to the project directory:

   ```bash
   cd omniscope-ai
   ```

3. Open `index.html` in your preferred web browser.

## Configuration

The `script.js` file contains a `CONFIG` object for configuring the application's endpoints and demonstration settings.

| Configuration | Description |
|---|---|
| `predictEndpoint` | Optional API endpoint for emissions prediction. |
| `waitlistEndpoint` | Optional API endpoint for waitlist submissions. |
| `demoThresholdTCO2e` | Configurable demonstration threshold for emissions warnings. |

### API Payloads

**Prediction Request:**
```json
{
  "production_tonnes": 100,
  "energy_mwh": 50,
  "export_distance_km": 500
}
```

Expected response:

```json
{
  "predicted_tco2e": 125.5
}
```

**Waitlist Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "role": "Manufacturer"
}
```

## Current Limitations

- The emissions predictor currently uses an illustrative placeholder formula rather than a trained and validated machine learning model.
- Prediction and waitlist API endpoints are optional and not connected by default.
- The waitlist currently operates in demonstration mode and does not persist submissions.
- Revenue streams represent proposed business models and are not yet commercially operational.
- Emissions warning thresholds are illustrative and should not be interpreted as scientific or regulatory standards.

## Future Development

- Train and integrate a machine learning regression model using relevant emissions datasets.
- Develop a backend API for real-time emissions predictions.
- Introduce historical emissions tracking and reporting.
- Expand analytical capabilities for supply-chain sustainability.
- Explore integrations with industrial data systems.

## Project Links

- **Live Website:** [(https://omniscope-ai-52aee.web.app/)](https://omniscope-ai-52aee.web.app/)
- **GitHub Repository:** https://github.com/hatimkhan-007/omniscope-ai

## Team Members
  -  Uzair Khan    F2024376506 ( Leader )
  -  Zaina Farooq  F2024376193
  -  Laiba Afzal   F2024376392
  -  Shameer John  F2024376399
  -  Kashif Hafeez F2024376314

---

**OmniScope AI — Building a smarter, more sustainable industrial future.**
