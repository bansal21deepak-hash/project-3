# Deepak Bansal: Interactive Portfolio (Week 3: JavaScript)

## Project Overview
A one-page portfolio for Deepak Bansal (B.Pharm, BCA and DNYS student, Mathura). Goal: add interactivity with plain JavaScript.

## Setup Instructions
1. Unzip the project or clone the repository.
2. Open `index.html` in a modern browser. No installation or build step is needed.
3. Press F12; the Console should show `script.js loaded`.

## Code Structure
    index.html    page structure and content
    style.css     layout, light and dark themes
    script.js     all behaviour
    images/       photo, award slides, screenshots/

## Features
- Time-based greeting and current year
- Dark/light mode, saved in the browser
- Show/hide education
- Award slider with previous/next and hover zoom
- Internship list with status filter
- Live skill search
- Learning goals to-do list (add, complete, remove), saved in the browser
- Contact form with real-time validation that opens the visitor's email app

## Form Validation Logic
Values are trimmed. Name: at least 2 characters. Email: `text@text.text` with no spaces. Message: 10 to 500 characters. Fields are checked on input and blur; all are checked on submit. A valid form opens a `mailto:` draft; nothing is sent until the visitor sends it.

## Technical Details
- Data: `slides`, `internships`, `skills` and `todos` are arrays; `rules` maps each field to a validator.
- Slider: `(index + length) % length` wraps at both ends.
- Rendering: lists are rebuilt from the data after each change. `renderCards()` is reused for internships and skills.
- Storage: `localStorage` keeps `darkMode` and `todos`, inside `try...catch`.
- Safety: typed text is inserted with `textContent`.

## Screenshots
![light](images/screenshots/light.png)
![dark](images/screenshots/dark.png)
![awards](images/screenshots/awards.png)
![internships](images/screenshots/internships.png)
![skills](images/screenshots/skills.png)
![goals](images/screenshots/goals.png)
![form-errors](images/screenshots/form-errors.png)

## Testing Evidence
Automated browser tests in Chromium (Playwright):

| Test case | Result |
|---|---|
| Photo loads | PASS |
| Dark mode persists after reload | PASS |
| Education shows | PASS |
| Education hides | PASS |
| Slider wraps backwards | PASS |
| Slider wraps forwards | PASS |
| All shows 5 internships | PASS |
| Completed shows 2 | PASS |
| Ongoing shows 3 | PASS |
| Skill search finds one match | PASS |
| Unknown skill shows No match | PASS |
| 4 starter goals | PASS |
| Empty goal ignored | PASS |
| Goal added as plain text | PASS |
| Goals persist | PASS |
| Goal removed | PASS |
| Empty form shows 3 errors | PASS |
| Bad email rejected | PASS |
| Valid form accepted | PASS |
| No sideways scroll at 360px | PASS |
| No JavaScript errors | PASS |
