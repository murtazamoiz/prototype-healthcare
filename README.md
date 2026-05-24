# Patient Self-Service

## Overview

This is a mobile-first patient self-service app — a digital extension of a hospital experience, designed for a single user: the patient. It runs as a single-page React application centered in a 390px viewport, mimicking a native phone app. The interface is calm, clinical, and trustworthy, built around four bottom tabs: Symptoms, Records, Appointments, and Book. Every screen prioritizes glanceability — a patient can look at any screen for three seconds and know what is happening with their health.

The user is a patient managing chronic conditions. They hire this app to do four jobs: report symptoms without calling the hospital, understand their health history at a glance, never miss an upcoming appointment, and book follow-ups without navigating a phone tree. In a healthcare context, this matters because missed appointments, unreported symptoms, and opaque records are the leading causes of preventable complications. The app removes friction from each of these touchpoints — not by adding features, but by making the essential ones effortless.

## Features

### Symptom Self-Reporting

Accessed by tapping the **Symptoms** tab in the bottom navigation. The patient sees a form titled "How are you feeling?" with a warm subtitle inviting them to describe their symptoms. The form contains nine fields: a free-text description textarea, symptom type chips (Pain, Fatigue, Breathing, Digestive, Skin, Neurological, Other), body location chips with an optional text override, a duration field (number + Hours/Days/Weeks selector), a 1–10 severity scale with "Barely noticeable" and "Unbearable" labels, onset pattern pills (Sudden/Gradual), associated symptoms chips (None, Fever, Nausea, Vomiting, Dizziness, Shortness of breath, Fatigue), an optional triggers/relieving factors textarea, and a Yes/No toggle for medications taken with a conditional free-text field. The submit button is disabled until all required fields (1–7) are filled, with a muted helper text explaining why. On submit, the form transitions to a warm confirmation message: "We've received your report, Meera. A member of your care team will review this. You don't need to call or follow up — we'll reach out if anything needs your attention." Below this message, the Care Companion panel appears and begins the AI triage conversation.

### Health Records View

Accessed by tapping the **Records** tab. At the top, a sticky horizontal pill tab switcher offers three views: Visits, Prescriptions, and Lab Reports. All records are grouped by month and year along a vertical timeline — a thin line runs down the left edge with a colored dot at each entry, sorted reverse-chronologically. A quiet "Showing 2 years of records" summary line sits at the top of each tab. Cards are collapsed by default; tapping expands one at a time with a rotating chevron animation. Visits cards show date, doctor name, specialty, reason, and an outcome badge (Reviewed/Follow-up scheduled). Expanded visits reveal full outcome/diagnosis text, next follow-up action, and any prescriptions issued. Prescriptions cards show drug name, dosage, frequency, status badge (Active/Completed), and prescribing doctor. Expanded prescriptions reveal start date, instructions, drug class, and any flagged interactions. Lab Reports cards show date, ordering doctor, and a badge for flagged values (or "All normal"). Expanded lab reports show a table of test values with name, result, reference range, and status — flagged rows have a yellow left border and "High" or "Low" labels. Interpretation notes appear below for flagged values.

### Upcoming Appointments

Accessed by tapping the **Appointments** tab. The top of the screen features a "Next Appointment" hero card — the soonest upcoming appointment, displayed larger than everything else with the doctor's name in bold, a countdown badge if within 7 days ("In 3 days"), and date/time immediately visible. Below the hero, a section header "Also Upcoming" lists remaining appointments as compact cards showing doctor name (bold), specialty (muted), date pill badge, and time — all visible without tapping. Tapping any card expands it to reveal the full clinic name and address, doctor's qualifications, appointment reference number (e.g., APT-2026-0415), and two buttons: Reschedule and Cancel. Tapping Cancel opens a bottom confirmation sheet repeating the appointment details with a destructive red "Yes, Cancel Appointment" button and a secondary "Keep Appointment" button — on confirmation, the card fades out and is replaced with an inline note. Tapping Reschedule opens a bottom sheet with available time slots grouped by date; selecting a new slot and confirming updates the card in place with a "Rescheduled" badge. If all appointments are cancelled, a calm empty state appears: "You have no upcoming appointments." with a "Book an Appointment" button that navigates to the Book tab.

### Book a New Appointment

Accessed by tapping the **Book** tab. This is a step-based wizard with a progress bar at the top. Step 1: Pick a Specialty — a list of specialties with Lucide-style icons, doctor counts, and checkmarks; tapping selects and auto-advances after 400ms. Step 2: Choose a Doctor — cards showing name, qualification, years of experience, rating, and review count; tapping selects and highlights the card. Step 3: Select Date and Time — a horizontally scrollable 14-day date strip where available days are selectable and unavailable days are muted. Selecting a date reveals time chips below; tapping a chip selects it. A "Book Appointment" button appears at the bottom of this step — disabled until a time is selected, then enabled in primary blue. Tapping the button stores the appointment and shows a confirmation popup with a green checkmark, doctor name, specialty, date, and time, plus a "Done" button that returns the patient to the Appointments tab. The newly booked appointment immediately appears in the Upcoming Appointments tab.

### Care Companion

Appears on the **Symptoms** tab immediately after the patient submits their symptom report. A warm message confirms receipt, followed by an AI-powered triage conversation. The companion displays typing indicators (three animated dots) while thinking. AI messages appear in light-blue bubbles on the left; patient messages appear on the right. The companion asks 1–2 medically relevant clarifying questions, one at a time. After the conversation, a recommendation card appears: green for "Rest and Monitor," blue for "Book a GP Visit" (with a button that navigates to the Book tab pre-filtered to General Medicine), or red for "Seek Urgent Care" (with a hospital emergency number, 044-2345-6789). The Care Companion is powered by Google Gemini Flash.

## Project Structure

```
patient-self-service/
├── .env                          # Environment variables — stores VITE_GEMINI_API_KEY (gitignored)
├── .env.example                  # Template for required environment variables
├── .gitignore                    # Ignores node_modules, dist, .env, *.local, CLAUDE.md
├── index.html                    # Entry HTML — injects React root, mobile meta tags, favicon, PWA tags
├── package.json                  # Project manifest — React + Vite + @vitejs/plugin-react
├── package-lock.json             # Locked dependency tree
├── prompts.txt                   # Build prompts log — sequential instructions for each feature
├── rules.txt (CLAUDE.md)         # Design system spec — colors, typography, motion, component behavior
├── vite.config.js                # Vite config — React plugin, dev server port 5173, host mode
├── dist/                         # Production build output (gitignored)
│   ├── index.html
│   └── assets/                   # Bundled JS and CSS
└── src/
    ├── main.jsx                  # React entry point — StrictMode + createRoot
    ├── App.jsx                   # Root component — AppProvider, tab navigation, header, screen router
    ├── styles.css                # Global CSS — CSS variables, resets, animations, scrollbar styles
    ├── screens/
    │   ├── SymptomsScreen.jsx    # Symptom reporting form + Care Companion integration
    │   ├── RecordsScreen.jsx     # Health records view with three sub-tabs (Visits/Prescriptions/Lab Reports)
    │   ├── AppointmentsScreen.jsx # Upcoming appointments with hero card, expand/collapse, cancel/reschedule
    │   └── BookScreen.jsx        # 5-step appointment booking wizard with confirmation popup
    ├── components/
    │   └── CareCompanion.jsx     # AI triage chat panel — typing indicator, recommendation card, chat input
    ├── context/
    │   └── AppContext.jsx        # React Context — activeTab, patient, appointments, bookingFilter, navigate actions
    ├── data/
    │   └── mockData.js           # All hardcoded data — patient, doctors, visits, prescriptions, labs, slots
    └── services/
        └── gemini.js             # Gemini API client — callGemini(symptomData, conversationHistory)
```

## Setup and Running Locally

```bash
# 1. Clone the repository
git clone <repository-url>
cd patient-self-service

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
```

Edit `.env` and add your Gemini API key:

```bash
VITE_GEMINI_API_KEY=your_actual_gemini_api_key_here
```

Get your free Gemini API key at: [https://aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)

If the key is missing or left as `your_key_here`, the Care Companion feature will degrade gracefully — it shows a static fallback message instead of the AI conversation: "We've received your report, Meera. A member of your care team will review it and follow up with you." All other features work normally without the key.

```bash
# 4. Start the development server
npm run dev
```

The dev server runs on `http://localhost:5173` by default. Open this in a browser, preferably in mobile device emulation mode (390px width) for the intended experience.

```bash
# 5. Production build
npm run build

# 6. Preview production build
npm run preview
```

## Tech Stack

- **React 18 (with StrictMode)** — Chosen because the app is a single-page interactive experience with significant local state (form inputs, expanded cards, wizard steps, chat history). React's component model and hooks keep the symptom form, booking wizard, and appointment management decoupled while sharing state through context.

- **Vite** — Chosen for fast dev server start and instant HMR. The entire prototype compiles in under 2 seconds, which matters when iterating on the booking wizard and Care Companion conversation flow. Vite also handles environment variable injection (`import.meta.env`) cleanly for the Gemini API key.

- **Google Gemini Flash (gemini-2.0-flash)** — Chosen for the Care Companion triage feature. Free tier, sufficient rate limits for prototyping, and fast enough response times that the typing indicator feels natural. The system prompt constrains it to ask only medically relevant questions and deliver one of three recommendation actions. The API is called directly from the client via fetch.

- **Inline SVG icons** — All icons are inline SVG with 1.5px stroke width, matching the Lucide style system. Chosen to avoid any icon library dependency and to stay strictly within the design system defined in `rules.txt` (CLAUDE.md).

- **CSS Variables** — All colors, spacing, typography, and radii are tokenized in `:root`. Chosen to enforce design system consistency across screens without a CSS-in-JS library or Tailwind. Enables changing the entire app feel by editing a single file.

## Technical Decisions and Trade-offs

The app was built using the MiniMax model through CLI via Nvidia's NIM APIs, with successive prompts defining each feature. This development approach means the codebase was iteratively constructed feature-by-feature, which shows in the structure but does not affect runtime behavior.

The Care Companion uses **Google Gemini Flash (free tier)** for live AI triage conversations. Gemini Flash was chosen over alternatives (like GPT-4 or Claude) for three reasons: it has a generous free tier with no credit card required, sufficient rate limits for a single-user prototype, and fast response times that make the typing indicator animation feel natural. However, the free tier rate limit means concurrent sessions at scale are not realistic — this is a prototype constraint, not a production architecture. A production app would need a proxy server with API key management, request queuing, and rate limiting.

Response quality trade-off: Gemini Flash has lighter guardrails than paid models, which means occasional formatting inconsistencies (e.g., added markdown, extra line breaks, or non-JSON text when JSON was requested). The frontend handles this defensively — the `gemini.js` service falls back to a graceful static message if the response structure is unexpected, and recommendation extraction uses regex matching as a backup to JSON parsing.

All data is **hardcoded mock data**. There is no backend, no database, and no real patient records. The `mockData.js` file contains complete patient profiles, doctors, visits, prescriptions, lab reports, and appointment slots. This means the app cannot persist any patient-submitted data across sessions — it is a pure frontend prototype.

State is managed **entirely in React context** (`AppContext`). This is appropriate for a prototype with four screens and a single user, but it would need rethinking at scale. The entire application state (active tab, booking selections, appointments list) lives in a single context provider. There is no data fetching layer, no caching, and no optimistic updates — all state changes are synchronous and immediate.

There is **no authentication layer**. The app opens directly to a mocked patient profile ("Meera Nair"). Any user who opens the app sees the same data. This is a deliberate prototype simplification — adding authentication would require a backend, session management, and user data isolation, all of which are out of scope for this build.

**Inline styles** are used throughout (`style={{ ... }}` props). This was chosen to avoid any CSS-in-JS library or Tailwind dependency, keeping the project purely React + Vite. The trade-off is that there are no shared styled-component abstractions — each screen defines its own layout. However, all values reference CSS variables from `styles.css`, so the design system is still enforced.

**No external UI libraries** — every component (chips, badges, bottom sheets, timeline, calendar strips, booking wizard) is built from scratch. This keeps the bundle small and the design system strictly controlled, but it means some components (like the date strip or bottom sheet) would be more robust if built with a library like `@radix-ui` in production.

**No routing** — The app uses simple state-based view switching (`activeTab` in context). This works for four tabs but would not scale beyond a few more screens.

**No error monitoring or observability** — There is no Sentry, no logging service, and no analytics. If the Gemini API call fails, the user sees a generic fallback message. In production, each failure would need to be logged and alerted.

## Out of Scope

The following are intentionally not built but would be required in a production-ready version:

- **User authentication and session management** — The app has no login, no password reset, no JWT tokens, and no session expiry. Every user sees the same mocked profile.
- **A real backend and API layer** — There is no server, no REST API, no GraphQL, and no request/response contract. All data is static JS exports.
- **A live database for patient records** — No PostgreSQL, MongoDB, or any persistent storage. Data does not survive a page refresh.
- **Integration with hospital information systems (HIS/EMR)** — No HL7/FHIR integration, no Epic/Cerner connectivity, no real-time sync with hospital records.
- **Real appointment scheduling systems** — Booking just adds to an in-memory array. No actual calendar is checked, no doctor is notified, and no slot is reserved in a real scheduling system.
- **Prescription management APIs** — Prescription data is static. There is no integration with pharmacy systems, refill requests, or medication adherence tracking.
- **Lab report ingestion pipelines** — Lab values are hardcoded. There is no PDF parsing, no LIS integration, and no automatic flagging based on new results.
- **Push notifications** — No service worker, no FCM/APNs integration, no appointment reminders delivered to the device.
- **Multi-language and accessibility compliance** — The app is English-only. There is no screen reader testing, no WCAG 2.1 AA audit, no high-contrast mode, and no font-size scaling beyond the browser default.
- **HIPAA/DPDP data compliance infrastructure** — No encryption at rest, no audit trails, no data residency controls, no consent management, and no right-to-erasure implementation.
- **Audit logging** — No record of who viewed what, when, or from which device. No tamper-evident logs.
- **Role-based access control** — There are no doctors vs patients vs admins. The app is single-role (patient only).
- **Error monitoring and observability** — No Sentry, LogRocket, Datadog, or equivalent. No performance monitoring (Lighthouse scores are not tracked), no API call metrics, and no user behavior analytics.
- **Offline support** — No service worker, no IndexedDB, no background sync. The app requires an active internet connection for the Gemini integration and does nothing when offline.
- **Testing** — No unit tests, no integration tests, no E2E tests (Cypress/Playwright), and no visual regression testing.
- **CI/CD pipeline** — No GitHub Actions, no automated deployment, no staging environment, and no preview deployments.
- **Form validation** — The symptom form only checks for presence, not for medical plausibility (e.g., a severity of 20 is accepted, a duration of 9999 hours is accepted).
- **Accessibility testing** — `aria-label` is used sparingly. There is no testing with screen readers, no keyboard-only navigation testing, and no focus management beyond the form inputs.
- **Rate limiting on the booking flow** — A patient could theoretically create unlimited appointments by rapidly clicking the booking button. There is no debounce, no request deduplication, and no server-side validation.
- **Data integrity** — Cancelling an appointment just sets a `_cancelled` flag. There is no soft-delete with a timestamp, no reason capture, and no way to recover a cancelled appointment.

## Next Steps

1. **Persisted Symptom History** — Store every submitted symptom report with a timestamp, making it browsable in the Records view alongside visits and prescriptions. This gives the patient (and their care team) a longitudinal view of their condition trends, which is critical for chronic disease management but currently lost after each session.

2. **Care Companion Conversation Memory** — Persist the full Care Companion conversation in `localStorage` so that if the patient refreshes the page or revisits the Symptoms tab, they see their ongoing triage thread rather than starting over. This matters because chronic patients often have ongoing, evolving symptoms and should not lose context mid-conversation.

3. **Medication Reminder System** — Add a subtle daily reminder notification for active prescriptions (Metformin twice daily, Levothyroxine before breakfast), surfaced as a card on the Appointments tab or as a dedicated "Today" section. For a patient on five medications across three conditions, missing a dose is a real risk — and the app already knows what they're supposed to take.

4. **Lab Value Trend Charts** — Render trend graphs for tracked lab values (HbA1c, LDL, TSH, etc.) over time, accessible from the Lab Reports tab. For a diabetic patient like Meera, seeing HbA1c move from 7.8% to 7.2% visually reinforces that management is working — or alerts them early if it starts climbing again.