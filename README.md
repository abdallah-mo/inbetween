# InBetween

InBetween is a small interactive web app that helps users turn a few spare minutes into a meaningful action. The app suggests activities based on the amount of time available, current energy level, and the kind of task the user wants to do.

[![Activity picker](https://github.com/abdallah-mo/inbetween/actions/workflows/ci.yml/badge.svg)](https://github.com/abdallah-mo/inbetween/actions/workflows/ci.yml)

## Try a break

Open `index.html` locally. Select **5 min → Low → Move** and click **Find My Moment**. The result is **Try this: Stretch for a Few Minutes**. With **10 min → Normal → Learn**, retry switches between two choices.

```mermaid
flowchart LR
  Choices --> Filter[Exact match in built-in list] --> Random[Random selection] --> Result
  Form --> List[Session-only My Moments]
```

This is a rule-based front-end project. Some combinations have no match. Custom moments are separate from the suggestion pool and disappear on reload.

## Checks

With Node.js 24, run `node --check js/script.js` and `node --test test.cjs`. The tests exercise the actual script with a small DOM fixture. Check layout and keyboard navigation in a browser before UI changes.

## Features

- Select available time: 5 min, 10 min, 20 min, 30+ min
- Select energy level: Low, Normal, High
- Select goal: Learn, Create, Organize, Relax, Move
- Get a suggestion based on current choices
- Try another option from the same combination
- Add custom moments to a personal list
- Responsive layout for desktop and mobile devices

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript

## Project Structure

```text
inbetween/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## How to Run

1. Open the project folder.
2. Open `index.html` in your browser.
3. Use the form to choose time, energy, and goal.
4. Click `Find My Moment` to get a suggestion.

You can also run it using a local development server such as VS Code Live Server.

## How It Works

1. Choose how much time you have.
2. Choose your energy level.
3. Choose what you want to do.
4. Click the button to receive a matching activity.
5. Use the custom moments section to add your own activities.

## Author

Abdallah Mokhtar

