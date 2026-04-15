# Lesson 2: Vite and your first real React app

## Big idea

Lessons 1 and 1B used plain HTML files and CDN script tags so the concepts stayed visible.

Lesson 2 introduces a real React app setup with Vite.

Vite is the tool that helps with:

- starting a dev server
- handling JSX transforms for the app
- loading modules cleanly
- hot module replacement
- building optimized production files

React is still the library for components, state, and rendering.

## The app for this lesson

This lesson uses the real app in:

`apps/lesson-2-vite-react-app/`

This app intentionally stays in a simpler form:

- one main `App.jsx` file
- no `src/components/` folder yet
- focus stays on Vite, npm, scripts, entry points, and HMR

## The command to create the app

```bash
npm create vite@latest apps/lesson-2-vite-react-app -- --template react
```

## Break down the command

### `npm`

The Node package manager.

### `create`

Runs a starter package one time so it can scaffold a project.

### `vite@latest`

The package that creates the Vite project.

### `apps/lesson-2-vite-react-app`

The folder where the new app will be created.

### `--`

Passes the remaining arguments through to the Vite creator.

### `--template react`

Chooses the React starter template.

## The next commands

```bash
cd apps/lesson-2-vite-react-app
npm install
npm run dev
```

### What each one does

- `npm install`: downloads the packages listed in `package.json`
- `npm run dev`: starts the Vite dev server
- `npm run build`: creates a production build
- `npm run preview`: locally previews the production build

## Important vocabulary

### Dev server

A local server that runs while developing so the app can be viewed in the browser.

### Module

A JavaScript file that imports and exports code.

### Dependency

A package the project needs, such as `react`, `react-dom`, or `vite`.

### HMR

Hot Module Replacement. Save a file and Vite updates the page without a full reload.

### Production build

The optimized output created for deployment, usually inside `dist/`.

### Bundling

Preparing the app and its files for production so the browser can load them efficiently.

## What Vite is doing now that the CDN lessons did not do

- installing packages into `node_modules`
- reading scripts from `package.json`
- transforming JSX automatically
- handling CSS and asset imports
- giving fast file updates in development
- building deployable output

## Important teaching note about Babel

Lesson 1B showed Babel directly so students could see the concept clearly.

In this lesson, the important idea is not "Vite equals Babel."

The important idea is:

"The toolchain now handles the transform step for us."

Depending on the exact plugin and version, that transform may be handled by different tooling under the hood.

## Files to open live

1. `apps/lesson-2-vite-react-app/package.json`
2. `apps/lesson-2-vite-react-app/index.html`
3. `apps/lesson-2-vite-react-app/src/main.jsx`
4. `apps/lesson-2-vite-react-app/src/App.jsx`
5. `apps/lesson-2-vite-react-app/src/index.css`
6. `apps/lesson-2-vite-react-app/src/App.css`
7. `apps/lesson-2-vite-react-app/vite.config.js`
8. `apps/lesson-2-vite-react-app/eslint.config.js`

Notice what is not there yet:

- no `src/components/` folder
- no child component imports inside `App.jsx`

## What to point out live

1. `index.html` still exists, but it is smaller because Vite handles more of the setup.
2. `src/main.jsx` is the React entry point.
3. `src/App.jsx` is where the whole UI lives for this lesson.
4. `package.json` tells npm what scripts and dependencies exist.
5. `node_modules/` is the installed package folder.
6. `package-lock.json` records the exact installed dependency versions.
7. Vite gives a modern development workflow without manually wiring everything in the HTML file.
8. The app is still small on purpose so students can see the baseline before components are introduced.

## Good comparison to Lesson 1

### Lesson 1

- plain HTML file
- React from CDN
- no installed packages
- no build step

### Lesson 2

- generated app structure
- React installed through npm
- Vite dev server
- build tooling included

## Mini exercise

Ask students to:

- change the heading in `src/App.jsx`
- change the paragraph text
- click the counter
- save the file and watch HMR update the page

## Bridge to Lesson 3

The next lesson uses a second app:

`apps/lesson-3-components-app/`

That lets students compare the single-file Lesson 2 app with a version that expands into `src/components/`.
