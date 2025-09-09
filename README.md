# Gyro Playground (Spinny Genius)

An advanced interactive React web app simulating gyroscope physics for Zetpeak Hackathon 2025.

---

## Features & Design
- **Modern UI/UX:** Responsive layout, glassmorphism cards, gradient backgrounds, and custom controls for a beautiful experience.
- **Controls:** Spin speed, tilt angle, and friction sliders for real-time simulation.
- **Visualization:** 3D gyroscope rendered with Three.js, animated based on user input.
- **Info Display:** Real-time values for angular velocity, tilt angle, and friction, with physics explanations.
- **Authentication:** Login/Signup with Supabase, secure user management, and logout button.
- **Anomaly Detection (AI):** Monitors user input for unusual changes and displays alerts using a simple AI logic.
- **Blockchain Integration:** Button to save experiment data to blockchain using ethers.js and MetaMask (requires smart contract).

---

## AI Component
- **Anomaly Detection:**
  - Uses a custom function (`detectGyroAnomaly`) to flag rapid or unusual changes in spin speed, tilt angle, or friction.
  - Alerts users to interesting or unexpected gyro behaviors, encouraging exploration and learning.
  - Easily extendable to more advanced ML models or analytics.

---

## Blockchain Component
- **Experiment Logging:**
  - Uses ethers.js to connect to Ethereum (or compatible) blockchain via MetaMask.
  - Button: "Save Experiment to Blockchain" logs current simulation parameters (spin speed, tilt angle, friction) to a smart contract.
  - Requires a deployed contract with a `logExperiment` function (see `blockchainLogger.js` for ABI template).
  - Transaction status and errors are shown to the user.

---

## Authentication
- **Supabase Integration:**
  - Login and signup pages with modern dark UI and custom logo.
  - Secure authentication and session management.
  - Logout button for user control.

---

## How to Run
1. Install dependencies:
   ```sh
   npm install
   ```
2. Start development server:
   ```sh
   npm run dev
   ```
3. Build for production:
   ```sh
   npm run build
   ```

---

## Deployment
- Ready for Vercel: Just import the repo and deploy.

---

## Extending the Project
- **AI:** Add a chatbot, smart parameter prediction, or user analytics for deeper learning.
- **Blockchain:** Expand to NFT badges, decentralized leaderboards, or collaborative science features.
- **Physics:** Enhance simulation with more realistic effects or user-driven experiments.

---

## Physics Explanation
Angular momentum is the product of a spinning object's moment of inertia and its angular velocity. A gyroscope resists changes to its axis due to conservation of angular momentum. Friction gradually slows the spin, reducing stability. Tilt angle affects precession and the visible motion of the gyro.

---

For demo: Adjust sliders to see how spin speed, tilt, and friction affect the gyroscope's motion and stability. Use the blockchain button to log your experiment. Watch for anomaly alerts as you experiment!
