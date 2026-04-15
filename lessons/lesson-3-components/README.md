# Lesson 3: Components

## Big idea

Components are reusable pieces of UI.

Instead of placing all markup inside one large `App.jsx` file, a React app can
be split into smaller files with clear responsibilities.

## What this lesson teaches

- what a component is
- why component names start with an uppercase letter
- how components are organized into files and folders
- how components are imported and reused
- how components help an app grow without becoming messy

## The app for this lesson

This lesson uses a separate app:

`apps/lesson-3-components-app/`

That separation is intentional.

Students can compare it directly to Lesson 2 and see what changed when the app expands into components.

The app has a small components folder:

```text
src/
  App.jsx
  components/
    DemoButton.jsx
    HeroSection.jsx
    TopicCard.jsx
```

## The clean sentence to say out loud

"A component is a reusable piece of UI, usually written as a JavaScript function."

## Why uppercase names matter

React treats lowercase tags like `div`, `section`, and `button` as normal HTML
elements.

React treats uppercase names like `App`, `HeroSection`, and `DemoButton` as
custom React components.

### Good example

```jsx
<DemoButton />
```

### Different meaning

```jsx
<button />
```

The first is a React component.

The second is a normal HTML element.

## Component organization

For this lesson, the app is organized like this:

- `App.jsx` coordinates the page
- `HeroSection.jsx` renders the hero area
- `TopicCard.jsx` renders a reusable content card
- `DemoButton.jsx` renders a reusable button

That keeps `App.jsx` simpler and easier to read.

## Reuse in this lesson

The same `DemoButton` component is rendered more than once.

That is the key idea:

- write the component once
- render it wherever it is needed

## Important teaching note

This lesson lightly uses props to make reuse obvious.

That is okay.

Lesson 4 can zoom in on props more directly.

## Files to open live

1. `apps/lesson-3-components-app/src/App.jsx`
2. `apps/lesson-3-components-app/src/components/HeroSection.jsx`
3. `apps/lesson-3-components-app/src/components/TopicCard.jsx`
4. `apps/lesson-3-components-app/src/components/DemoButton.jsx`
5. `apps/lesson-3-components-app/src/App.css`

## What to point out live

1. `App.jsx` imports components from the `components/` folder.
2. Each component is a JavaScript function.
3. Each component name starts with an uppercase letter.
4. `DemoButton` is reused multiple times.
5. Splitting UI into components makes the app easier to maintain.

## Good comparison to Lesson 2

### Lesson 2

- focus on Vite and project setup
- one main component file
- no `src/components/` folder yet
- tooling was the star

### Lesson 3

- focus on React UI structure
- multiple component files
- explicit `src/components/` folder
- organization and reuse are the star

## Mini exercise

Ask students to:

- change the heading in `HeroSection.jsx`
- change one bullet list item in `TopicCard.jsx`
- add one more `DemoButton` in `App.jsx`
- save and see the page update

## Bridge to Lesson 4

The next lesson uses:

`apps/lesson-4-props-and-state-app/`

That app keeps the component structure from Lesson 3, then adds a direct lesson on props and state.
