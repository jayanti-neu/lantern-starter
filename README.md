# Lantern — Starter Project

This is the starter repository for the Lantern curriculum. You will build a Biblical Hebrew learning app called Holy Tongue from scratch, guided by a series of tickets from Maya, your senior developer mentor.

By the end you will have built and deployed a real, working app.

---

## Before You Start

You should already know:

- HTML, CSS, and JavaScript fundamentals
- What a React component is and how to write one
- `useState` — basic state and event handlers
- `useEffect` — basic side effects and data fetching

Everything beyond this is taught through the tickets.

---

## Setup

**1. Fork this repository**

Click the Fork button at the top right of this page. This creates your own copy to work in.

**2. Clone your fork**

```bash
git clone https://github.com/YOUR_USERNAME/lantern-starter.git
cd lantern-starter
```

**3. Install dependencies**

```bash
npm install
```

**4. Run the dev server**

```bash
npm run dev
```

You should see a blank page at `http://localhost:5173`. That is correct — you have not built anything yet.

**5. Run the tests**

```bash
npm test
```

You should see output like this:

```
✓ src/utils/RTLWrapper.test.tsx
✓ src/utils/SyllableTileRenderer.test.tsx
✓ src/utils/transliterationChecker.test.ts
✓ src/utils/hebrewLetterHintMap.test.ts
✗ src/components/WordCard.test.tsx  ← 11 failing
```

The utility tests pass. The `WordCard` tests fail. That is expected and correct — your first ticket is to build `WordCard`.

---

## How the Curriculum Works

You will receive tickets from Maya. Each ticket describes something to build. A test file is already written. Your job is to write the code until the tests pass.

**Red tests → you build → green tests → next ticket.**

Maya gives you more context early in the curriculum and less as you progress. By the end, a ticket might be a single sentence. The tests are always the source of truth.

Hints unlock after your first failed test run on a new ticket. You can choose to use them or not.

---

## What Is Already Here

### Data

All Stage 1 content is in `src/data/`:

- 6 vocabulary lessons
- 3 grammar lessons
- 3 Psalms (117, 100, 150) with full word breakdowns
- `curriculum.json` — the ordered lesson sequence
- `concept-registry.json` — grammar concept reminders

### Utilities

Four pre-built Hebrew utilities are in `src/utils/`. You did not build these — they are tools Maya prepared for you. Read their source files and tests to understand what they do before you use them.

- **`RTLWrapper`** — wraps Hebrew text with correct `lang` and `dir` attributes
- **`SyllableTileRenderer`** — renders a row of syllable tiles from a word's syllable data
- **`checkTransliteration`** — checks a learner's typed answer against accepted answers
- **`getHintsForWord`** — returns letter-to-sound hints for a Hebrew word

### Design System

`src/styles/lantern-design.css` contains every color, font, spacing value, and component class used in the app. There is also a rendered HTML preview at `src/styles/lantern-design-preview.html`.

**You should not pick any colors or font sizes yourself. Everything comes from this file.**

---

## Project Structure

```
src/
  components/       ← you build these
  pages/            ← you build these
  data/             ← content JSON files (do not edit)
  styles/           ← design system (do not edit)
  types/            ← TypeScript interfaces
  utils/            ← pre-built Hebrew utilities (do not edit)
  test/
    setup.ts
```

---

## Tech Stack

|            |                                           |
| ---------- | ----------------------------------------- |
| Framework  | React 19                                  |
| Language   | TypeScript                                |
| Build tool | Vite                                      |
| Routing    | React Router v6                           |
| Tests      | Vitest + React Testing Library            |
| Styles     | Custom design system (lantern-design.css) |

---

## A Note on the App You Are Building

Holy Tongue is a real Biblical Hebrew learning app. The goal is to help anyone read and understand all 150 Psalms in Hebrew. The content pipeline already exists — the data is already generated. What does not exist yet is the app that serves it.

That is what you are building.
