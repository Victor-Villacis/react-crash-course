# Lesson 4 Props and State App

This app is the teaching app for Lesson 4 of the crash course.

It exists so students can compare it with the Lesson 3 components app and clearly see the next step: data coming in as props and changing values living in state.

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
- `src/components/`: reusable UI pieces for the props-and-state lesson
- `src/index.css`: global styles
- `src/App.css`: component/page styles
- `vite.config.js`: Vite configuration
- `eslint.config.js`: linting rules

## Teaching note

Lesson 1B showed Babel directly in the browser.

This app builds on the Lesson 3 component structure, but now the teaching focus is how props and state work together.

`App.jsx` coordinates the lesson, props configure child components, and state tracks interactive changes inside components.
