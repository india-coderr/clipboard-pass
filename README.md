# Passcode Generator

A clean, responsive Passcode Generator web application built with React, Vite, and Tailwind CSS using pure JavaScript and JSX.

## Features

- **Instant Passcode Generation** — Automatically updates when length or character options change, plus a one-click regenerate (`↻`) button.
- **Customizable Length** — Adjust passcode length from `6` to `100` characters via a range slider.
- **Character Options** — Toggle inclusion of numbers (`0-9`) and special characters (`!@#$%^&*()_+`).
- **One-Click Copy** — Copies the generated passcode to the clipboard with visual `Copied!` feedback.

## Tech Used

- **React (`^19.3.1`)** & **React DOM (`^19.3.1`)** — UI components and state/ref hooks (`useState`, `useCallback`, `useRef`) in pure JavaScript & JSX.
- **Vite (`^8.4.0`)** & **`@vitejs/plugin-react` (`^6.3.0`)** — Fast development server with HMR and production bundling.
- **Tailwind CSS (`^4.3.5`)** & **`@tailwindcss/vite` (`^4.3.5`)** — Utility-first CSS styling with Tailwind v4 Vite plugin integration.
- **Oxlint (`^1.94.0`)** — Fast linting for JavaScript and React code.

## Project Structure

```text
├── index.html          # HTML entry point
├── package.json        # Dependencies and scripts
├── vite.config.js      # Vite + React + Tailwind CSS plugin configuration
└── src/
    ├── App.jsx         # Passcode Generator component
    ├── index.css       # Tailwind CSS import
    └── main.jsx        # React root render
```

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview the production build:**
   ```bash
   npm run preview
   ```

5. **Run the linter:**
   ```bash
   npm run lint
   ```
