# Lesson 2 Vite React App

This app is the teaching app for Lesson 2 of the crash course.

It exists so you can walk through a real Vite React project instead of only talking about tooling in the abstract.

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Important files

- `index.html`: the browser entry file
- `src/main.jsx`: the React entry point that mounts the app
- `src/App.jsx`: the main React component
- `src/index.css`: global styles
- `src/App.css`: component/page styles
- `vite.config.js`: Vite configuration
- `eslint.config.js`: linting rules

## Teaching note

Lesson 1B showed Babel directly in the browser.

This lesson shows the next step: a real toolchain where Vite and its React plugin handle the transform work for you during development and build time.

This Lesson 2 app intentionally keeps everything in one main `App.jsx` file so the tooling story stays easy to follow.
