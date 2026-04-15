# React Crash Course

This repo is set up in two simple parts so students can move through it without digging around:

- `lessons/` contains the lesson materials, code examples, and demos.
- `apps/` contains the Vite apps used in the later lessons.

## Course map

### Lesson 1: DOM, React as a library, and `React.createElement`

Lesson 1 focuses on the raw foundation behind React:

- React is a JavaScript library, not a new language
- the DOM as the browser's real node tree
- how `React.createElement(...)` is structured
- the three main pieces you pass in: `type`, `props`, and `children`
- how that compares to plain DOM JavaScript
- why React describes UI before updating the real DOM
- the difference between virtual DOM and shadow DOM

### Lesson 1B: JSX and Babel

Lesson 1B is the bridge between raw React and how React is usually written:

- what JSX is
- why JSX is just syntax sugar
- why browsers do not understand JSX directly
- how Babel transforms JSX into JavaScript
- why Babel-in-the-browser is good for teaching but not how production apps are built

### Lesson 2: Vite, tooling, and your first real React app

Lesson 2 moves into a real project structure:

- what `npm create vite` does
- why `npm install` exists
- what `npm run dev` starts
- how `package.json` scripts work
- what bundling and a production build mean
- how Vite and React split responsibilities
- why this lesson stays in one main `App.jsx` file on purpose

### Lesson 3: Components

Lesson 3 shifts from tooling into React structure with a separate app:

- what a component is
- why component names start uppercase
- how components are organized into files
- how components are imported into `App.jsx`
- how one component can be reused more than once
- how the app expands from a single-file UI into a `components/` folder

### Lesson 4: Props and state

Lesson 4 uses another separate app so students can compare the next expansion:

- what props are
- what state is
- how props and state are different
- how props configure a component
- how state changes over time
- how one component can receive props and also hold its own state

## How to run the first lessons

Lessons 1 and 1B are intentionally simple:

- no `npm install`
- no local React package setup
- no Vite yet

They run as plain HTML files with React loaded from a CDN.

From the project root:

```bash
cd react-crash-course
npm run serve:lessons
```

If you prefer, the script just runs:

```bash
python3 -m http.server 4173
```

Then open:

- `http://localhost:4173/lessons/lesson-1-react-create-element/side-by-side-demo.html`
- `http://localhost:4173/lessons/lesson-1b-jsx-and-babel/jsx-babel-demo.html`

## How to run Lesson 2

From the project root:

```bash
cd react-crash-course
npm run lesson-2:dev
```

You can also run it directly inside the app folder:

```bash
cd apps/lesson-2-vite-react-app
npm install
npm run dev
```

Lesson 2 intentionally stays simple:

- no `src/components/` folder yet
- one main `App.jsx` file
- focus stays on tooling, entry points, scripts, and HMR

## How to run Lesson 3

From the project root:

```bash
cd react-crash-course
npm run lesson-3:dev
```

You can also run it directly inside the app folder:

```bash
cd apps/lesson-3-components-app
npm install
npm run dev
```

Lesson 3 is the expansion:

- a `src/components/` folder appears
- `App.jsx` becomes the coordinator
- child components handle smaller pieces of UI

## How to run Lesson 4

From the project root:

```bash
cd react-crash-course
npm run lesson-4:dev
```

You can also run it directly inside the app folder:

```bash
cd apps/lesson-4-props-and-state-app
npm install
npm run dev
```

Lesson 4 expands again:

- props are shown first as data passed into child components
- state is shown next as changing component memory
- the last section combines both ideas in one reusable component

## Suggested teaching flow

1. Open the lesson folder at `lessons/lesson-1-react-create-element/`.
2. Start with the lesson `README.md`.
3. Show `react-example.js` and `dom-example.js` side by side.
4. Open `side-by-side-demo.html` in the browser while teaching.
5. Move to `lessons/lesson-1b-jsx-and-babel/`.
6. Show `jsx-example.jsx` next to `classic-transform-example.js`.
7. Open `jsx-babel-demo.html`.
8. Open `lessons/lesson-2-vite-and-first-react-app/README.md`.
9. Walk through `apps/lesson-2-vite-react-app/`.
10. Open `lessons/lesson-3-components/README.md`.
11. Walk through `apps/lesson-3-components-app/src/components/`.
12. Open `lessons/lesson-4-props-and-state/README.md`.
13. Walk through `apps/lesson-4-props-and-state-app/src/components/`.

## Folder structure

```text
react-crash-course/
  apps/
    lesson-2-vite-react-app/
    lesson-3-components-app/
    lesson-4-props-and-state-app/
  lessons/
    lesson-1-react-create-element/
    lesson-1b-jsx-and-babel/
    lesson-2-vite-and-first-react-app/
    lesson-3-components/
    lesson-4-props-and-state/
```

## Next lessons you can add later

- event handling
- rendering lists
- conditional rendering
- lifting state up
- effects with `useEffect`
