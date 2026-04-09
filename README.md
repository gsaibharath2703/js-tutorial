# JavaScript Hackathon Course

This course was built from `slides.pdf` and then redesigned to cover much more of the original source material.
It now has two tracks:

- `lessons/` for concept-by-concept JavaScript learning
- `labs/` for browser-presentable `html + css + js` practice

The goal is to help hackathon students move from syntax knowledge to real browser confidence.

## Course Structure

### `lessons/`

This track teaches JavaScript concepts through self-explanatory `.js` files.
Each lesson is written like lecture notes with:

- a title
- a goal
- explanations in comments
- code examples
- expected output notes
- common mistakes
- practice prompts
- W3Schools links for deeper study

### `labs/`

This track turns browser-related topics into real runnable demos.
Each lab folder contains:

- `index.html`
- `style.css`
- `script.js`
- `README.md`

You should open the lab `index.html` files directly in a browser.

### `references/`

This folder gives deeper-study material, especially W3Schools links and topic mapping.

## Recommended Learning Order

1. Finish the concept lessons in `lessons/`
2. After DOM-related lessons begin, open the matching browser labs in `labs/`
3. Use `references/` when you want deeper reading after class or practice

## How To Run Concept Lessons

Most lesson files are plain JavaScript files that can be checked or run with Node.

Syntax check:

```bash
node --check lessons/01-intro-and-running-js.js
```

Run a lesson:

```bash
node lessons/01-intro-and-running-js.js
```

## How To Open Browser Labs

Each lab lives in its own folder under `labs/`.
Open the `index.html` file in your browser.

Example:

- `labs/01-dom-basics/index.html`
- `labs/03-events/index.html`
- `labs/06-mini-app/index.html`

## Why The Course Has Two Tracks

Reading `.js` lessons helps students understand the ideas clearly.
Opening browser labs helps students see those ideas behave like real app features.
This combination is better for a hackathon than either theory-only or demo-only teaching.

## Source Coverage

The redesign maps much more closely to the original slide deck than the first version.
The extracted outline used for coverage review is stored at:

- `docs/superpowers/specs/2026-04-09-slide-outline.tsv`

## Learn More

Use the topic index here for deeper study:

- `references/w3schools-index.md`
- `references/lesson-map.md`

## Final Goal

After working through the lessons and labs, a student should be able to:

- read and write JavaScript with more confidence
- understand browser-side JavaScript better
- build small interactive front-end features
- use W3Schools to continue learning specific topics in more depth
