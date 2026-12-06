# Huurbaken — Direct Rented Property Acquisition Platform

A responsive, bilingual (**English** & **Dutch**) web application built for **Huurbaken**, a fictional German company that purchases rented homes and multi-unit buildings directly from property owners. The primary goal of the site is to help property owners understand the direct purchase process and submit their contact and property details for follow-up.

---

## Live Deployment & Repository

* **Live HTTPS Link (Netlify):** `[PENDING — ADD NETLIFY LIVE URL HERE]`
* **Git Repository:** `https://github.com/ahmed-shahriar04/Huurbaken`

---

## Brand Identity & Design System

* **Brand Name:** Huurbaken *(fictional test/challenge project)*
* **Logo & Favicon Assets:**
  * Primary Logo SVG: `public/huurbaken-logo.svg`
  * Favicon: `app/icon.svg` (wired from the SVG logo for automatic Next.js favicon detection)
* **Color Palette:**
  * Background (`--color-sand`): `#F7F4EE`
  * Surface / Cards (`--color-mist`): `#E7EFEE`
  * Primary (`--color-teal`): `#234E52`
  * Accent (`--color-terracotta`): `#C96A4B`
  * Accent Hover / Text (`--color-terracotta-deep`): `#A85638`
  * Soft Accent (`--color-clay`): `#F6E6DE`
  * Body Text (`--color-ink`): `#1E2B2D`
  * Secondary Text (`--color-muted`): `#5C6B6D`
  * Borders (`--color-line`): `#E5DFD3`
* **Typography & Animations:**
  * Font Family: **Inter** (`next/font/google`, `--font-inter`, applied via `--font-sans` in `app/globals.css`)
  * UI Components & Icons: `shadcn` (`@base-ui/react`), `lucide-react`, `@fortawesome/fontawesome-free`
  * Animations & Transitions: **AOS (Animate On Scroll)** (`aos`) combined with Tailwind CSS interactive/hover transitions

---

## Key Features

* **Bilingual Switcher (`EN` / `NL`):** Instant language switching between English and Dutch across navigation, sections, form fields, validation messages, and confirmation feedback using `LanguageProvider` and `lib/translations.js` (test/fictional data only).
* **Owner-Focused Landing Experience:** Clear value proposition, trust highlights, step-by-step process overview, owner benefits, FAQ section, scroll animations, and footer.
* **Property Owner Lead Form:** Client-side validation, error feedback, submit-button state handling, and a confirmation/success state upon submission (simulated submission flow).
* **Responsive Layout & Mobile Navigation:** Responsive across mobile, tablet, and desktop viewports with an interactive mobile burger menu.

---

## Tech Stack

* **Framework:** Next.js 16.5.0 (App Router, Turbopack) with React (`.jsx`)
* **Styling & UI:** Tailwind CSS 4.3.5, `shadcn` (`@base-ui/react`), `lucide-react`, `@fortawesome/fontawesome-free`
* **Animations:** `aos` + Tailwind CSS transitions
* **Hosting & Version Control:** Git & GitHub, deployed on Netlify

---

## Getting Started Locally

Follow these steps to run the project on your local machine:

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/ahmed-shahriar04/Huurbaken.git](https://github.com/ahmed-shahriar04/Huurbaken.git)
   cd Huurbaken
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser to view the app.

4. **Create a production build:**
   ```bash
   npm run build
   npm start
   ```

---

## Notes & Future Improvements

* **Test Data Only:** All copy, contact details, and form submissions in this challenge build use placeholder/test data and do not store real personal or sensitive records.
* **Potential Next Steps:** Connect the lead form to a persistent backend/CRM webhook, add dedicated legal/privacy pages (`Impressum` / `Privacy`), and expand automated accessibility and cross-browser testing.