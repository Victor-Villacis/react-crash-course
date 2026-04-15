# Lesson 3 Components App

This app is the teaching app for Lesson 3 of the crash course.

It exists so students can compare it with the Lesson 2 Vite app and clearly see what changes when a React app grows into a `src/components/` folder.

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
- `src/components/`: reusable UI components for the Lesson 3 refactor
- `src/index.css`: global styles
- `src/App.css`: component/page styles
- `vite.config.js`: Vite configuration
- `eslint.config.js`: linting rules

## Teaching note

Lesson 1B showed Babel directly in the browser.

This app builds on the Lesson 2 toolchain, but now the teaching focus is React structure and reuse.

`App.jsx` coordinates the page while child files inside `src/components/` handle smaller parts of the UI.
