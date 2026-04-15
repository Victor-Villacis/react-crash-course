# Lesson 1B: JSX and Babel

## Big idea

JSX is a nicer way to write UI in React.

It looks HTML-like, but it is not HTML. It must be transformed into JavaScript before the browser can run it.

## The core sentence

"JSX is syntax sugar for creating React elements."

## The teaching flow

Start with JSX:

```jsx
const jsxCard = (
  <section className="demo-card">
    <h2>Hello from JSX</h2>
    <p>JSX is a nicer way to describe UI.</p>
  </section>
);
```

Then show the classic mental-model transform:

```js
const createElementCard = React.createElement(
  "section",
  { className: "demo-card" },
  React.createElement("h2", null, "Hello from JSX"),
  React.createElement("p", null, "JSX is a nicer way to describe UI.")
);
```

## Important teaching note

For teaching, it is perfect to say:

`JSX -> Babel -> React.createElement(...)`

That gives beginners the right mental model.

More advanced note:

In many modern React setups, JSX may transform into helper calls like `jsx(...)` instead of literally `React.createElement(...)`, but the big idea is still the same:

JSX becomes JavaScript function calls.

## How to run this lesson

Run a tiny local server from the project root:

```bash
cd react-crash-course
npm run serve:lessons
```

Then open:

```text
http://localhost:4173/lessons/lesson-1b-jsx-and-babel/jsx-babel-demo.html
```

## Do you need Babel?

### For raw `React.createElement(...)`

- No.
- It is already normal JavaScript.

### For JSX

- Yes, unless another tool transforms it first.
- The browser does not understand JSX by itself.

## Why this lesson uses Babel in the browser

This lesson uses Babel Standalone from a CDN so you can teach the transform without setting up Vite yet.

That is good for demos and teaching.

That is not how production React apps are normally built.

## Should you show the transformed output live?

Yes, as a short reveal.

It helps students see that:

- JSX is not magic
- Babel changes JSX into JavaScript
- the result is still ordinary JavaScript that React can use

Keep it short, though. The main lesson is the mental model, not reading every line of transformed output.

## Console command to show the transform

Open the browser DevTools console on `jsx-babel-demo.html` and run:

```js
transformLessonJsx()
```

That helper is built into the page. It prints the generated JavaScript to the console and returns it.

## Files in this lesson

- `jsx-example.jsx`: the JSX source
- `classic-transform-example.js`: the raw JavaScript equivalent
- `jsx-babel-demo.html`: side-by-side browser demo using React, ReactDOM, and Babel Standalone

## What to point out live

1. JSX looks like HTML, but it is JavaScript syntax.
2. Babel transforms JSX before the browser runs it.
3. The result is still a React element object.
4. JSX is more readable, but it is not magic.

## Bridge to Lesson 2

Once students understand raw React and JSX, the next lesson can introduce Vite as the normal development setup that handles these transforms for us automatically.
