# Lesson 1: Understanding `React.createElement`

## Big idea

React is a JavaScript library for building user interfaces.

It is not a browser feature, and it is not a new language. It is just JavaScript code we load into the page.

Instead of manually creating a DOM node, setting its class, adding text, and attaching it ourselves, we can write:

```js
React.createElement("h2", { className: "lesson-title" }, "Hello from React");
```

That call gives React a description of the UI:

- `"h2"`: what kind of element we want
- `{ className: "lesson-title" }`: the props or configuration for that element
- `"Hello from React"`: the child content inside the element

This lesson also includes a tiny component example so students can see that a
React component can just be a JavaScript function returning
`React.createElement(...)`.

## Important teaching note

`React.createElement(...)` does not directly create a real DOM node.

It creates a React element object. Then ReactDOM uses that object to figure out what should be rendered in the browser.

## How to run this lesson

This lesson does not need `npm install`, local React packages, or Babel.

Run a tiny local server from the project root:

```bash
cd react-crash-course
npm run serve:lessons
```

Then open:

```text
http://localhost:4173/lessons/lesson-1-react-create-element/side-by-side-demo.html
```

## What React is doing

This is the mental model to teach:

1. `React.createElement(...)` returns a plain JavaScript object.
2. React builds an in-memory description of the UI.
3. React compares the new description with the previous one.
4. ReactDOM updates the real browser DOM with the needed changes.

For beginners, it is fine to call that in-memory description the "virtual DOM."

## Real DOM vs virtual DOM vs shadow DOM

### Real DOM

- The actual browser nodes, like real `div`, `h2`, and `button` elements.
- This is what the browser paints on the screen.

### Virtual DOM

- A React concept and mental model.
- An in-memory representation of what the UI should look like.
- Not a browser API.

### Shadow DOM

- A real browser feature used by web components.
- It creates encapsulated DOM trees.
- React's virtual DOM is not the same thing as shadow DOM.

## The clean sentence to say out loud

"React is a JavaScript library. `React.createElement` makes a JavaScript description of the UI, and ReactDOM uses that description to update the real DOM."

## Files in this lesson

- `react-example.js`: the React version
- `dom-example.js`: the plain DOM JavaScript version
- `side-by-side-demo.html`: a visual side-by-side demo you can open in a browser

## Compare the two approaches

### React

```js
const reactElement = React.createElement(
  "h2",
  { className: "lesson-title" },
  "Hello from React"
);
```

### React component without JSX

```js
function App() {
  return React.createElement("h2", null, "Hello from App");
}

const componentElement = React.createElement(App);
```

This is useful to show that:

- React components are still JavaScript functions
- JSX is not required for components
- `React.createElement(App)` tells React to render the component

### Plain JavaScript DOM

```js
const domHeading = document.createElement("h2");
domHeading.className = "lesson-title";
domHeading.textContent = "Hello from JavaScript";
```

## Compare the roles

### Plain DOM JavaScript

- creates the real DOM node directly
- updates the node directly
- you manually control the steps

### React

- creates a React element object first
- compares UI descriptions in memory
- updates the real DOM for you

## What to point out live

1. In plain JavaScript, we manually build a real DOM node step by step.
2. In React, we describe the node in one expression.
3. React uses that description later to render and update the DOM.
4. `className` is used in React because `class` is a JavaScript keyword.
5. React is not shadow DOM.
6. React is just JavaScript loaded as a library.
7. A React component can be a plain JavaScript function that returns a React element.

## Mini exercise idea

Change the example from an `h2` into a `button`.

Try changing:

- the element type
- the class name
- the text content

Then ask: what changed in React, and what changed in plain DOM JavaScript?

## Bridge to Lesson 1B

This raw `React.createElement(...)` form is the foundation.

In Lesson 1B, students can learn that JSX is just a nicer syntax that gets transformed into JavaScript before the browser runs it.
