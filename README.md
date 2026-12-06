# 2008 Civics Pass (NY)

A lightweight, mobile-first flashcard and practice test web app for the **2008 USCIS Civics Exam (100 questions)**, localized for **New York State**.

> **Live Demo: https://2008civicstest.netlify.app/

## Why I Built This
I built this for my sister to study on her phone. Because she applied for U.S. citizenship before the new exam mandate kicked in, she needed to study for the **2008 version** of the civics test — and most modern study sites had already moved on to the newer exam. Rather than settling for clunky PDFs, I built a fast, distraction-free study app tailored to her.

## Screenshots

| Study (Flashcards) | Practice Test |
| :---: | :---: |
| <img src="Study.png" alt="Study flashcards view" width="320" /> | <img src="Test.png" alt="Practice test view" width="320" /> |

## Features
- **All 100 Official 2008 Questions:** Sourced from the official USCIS 2008 Civics Test study materials, with New York State officials (Governor, U.S. Senators, State Capital) pre-filled.
- **Mobile-First Flashcards (`Study`):**
  - Tap-to-flip cards with smooth 3D animation.
  - Track progress across **Still Learning**, **Know**, and **Unstudied** buckets.
  - Tap any counter pill to filter and drill only the cards you need to review.
  - Shuffle, Previous, and Reset controls.
- **Simulated Practice Test (`Test`):**
  - 10 random multiple-choice questions matching the official 2008 passing threshold (**6/10 to pass**).
  - Immediate feedback on each answer, live score tracking, and a final review screen with one-tap **"Add Missed to Still Learning"**.

## Tech & Design Decisions
- **Vanilla HTML, CSS, and JavaScript:** Zero frameworks, zero dependencies, and no build step — loads instantly on mobile and deploys straight to Netlify.
- **`localStorage` Persistence:** Intentionally skipped a backend database and user accounts so progress saves privately in the browser with zero setup or hosting cost.
- **Easy to Customize:** State and current federal officials live in `questions.js`, making it easy to fork and swap in another state.

## Running Locally
Just open `index.html` in your browser, or run a local static server:

```bash
python3 -m http.server 8000
```

## Credits & Inspiration
- **UI & UX Inspiration:** Inspired by [CivicsPass.com](https://www.civicspass.com/study) — huge credit to its creator for designing such a clean, focused civics study experience.
- **Question Bank:** Official 2008 Civics Test questions from [USCIS](https://www.uscis.gov/citizenship).

## License
[MIT](LICENSE) — by KYJT
