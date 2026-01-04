# ShaunFitness (Angular 17)

Angular single-page app inspired by wger, tailored for ShaunFitness: daily workouts, lean muscle and fat loss tracks (including 90-day), meal prep guidance, calorie tracking, auth pages, community, and contact.

## Quick start

1) Install dependencies: `npm install`
2) Start dev server: `npm start`
	- Default port: http://localhost:4200
3) Build for production: `npm run build`

## Features

- Daily workout plan plus dedicated programs (lean muscle, fat loss, 90-day fat loss)
- Nutrition: meal prep templates and calorie tracker samples
- Auth screens: login and sign-up prompts
- Community check-ins and contact panel (contact: shaunfitness1)
- Tailwind CSS theming with expressive palette/fonts

## Tailwind setup

- Config: tailwind.config.js with custom colors/fonts
- Directives loaded in src/styles.scss
- Content scanning: index.html and all src/**/*.{html,ts}

## Project structure

- src/app/pages/home: landing shell + feature highlights
- src/app/pages/workouts + /program: workouts list and per-program view
- src/app/pages/nutrition: meal prep and calorie tracker
- src/app/pages/auth: login + signup
- src/app/pages/community, /contact: community feed and contact form
