# NexChain

NexChain is a next-generation, multitenant logistics platform designed specifically for pharmaceutical supply chains. It provides real-time visibility, AI-driven risk predictions, and strict compliance monitoring to ensure the safe and efficient transport of critical medical supplies.

## Features

*   **Control Tower Dashboard**: Real-time telemetry, live tracking, and AI risk scores for active shipments.
*   **Global Operations Tower**: A "Digital Twin" view of the global logistics network with animated routes and node status indicators for internal teams.
*   **Gemini AI Supply Chain Assistant**: A context-aware AI assistant trained on pharmaceutical logistics, cold chain compliance (2-8°C, -20°C, -70°C), and regulatory standards (21 CFR Part 11, GMP, GDP).
*   **Real-Time Incident Monitoring**: Simulate and broadcast logistics risks (e.g., temperature excursions, customs delays) across the network.
*   **Intelligent Route Planning**: A "What-If" simulator to compare transport modes (Air, Sea, Road) based on cost, time, and risk factors.
*   **Compliance Center**: A 21 CFR Part 11 compliant document management system with e-signature capabilities.

## Tech Stack

*   **Frontend**: React 19, Vite, Tailwind CSS, Framer Motion, Recharts, React Simple Maps
*   **Backend**: Node.js, Express
*   **Database**: SQLite (`better-sqlite3`)
*   **AI Integration**: Google Gemini API (`@google/genai`)

## Local Development

1. Clone the repository.
2. Install dependencies (using `--legacy-peer-deps` due to React 19 peer dependency updates in some mapping libraries):
   ```bash
   npm install --legacy-peer-deps
   ```
3. Create a `.env` file in the root directory and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:3000` in your browser.

## Deployment (Render)

This application is configured for easy deployment on [Render](https://render.com) using the included `render.yaml` blueprint.

1. Push your code to GitHub/GitLab.
2. In the Render Dashboard, click **New > Blueprint** and connect your repository.
3. Render will automatically provision a Free Web Service.
4. Add your `GEMINI_API_KEY` to the Environment Variables in the Render dashboard.

*Note: The free tier of Render uses ephemeral storage. The SQLite database (`nexchain.db`) will be reset when the server restarts or spins down due to inactivity.*
