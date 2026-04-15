# Lesson 4: Props and state

## Big idea

Props and state are easier to learn when they are compared directly.

- props are values passed into a component
- state is data the component remembers and can update

This lesson teaches them in that order:

1. props by themselves
2. state by itself
3. props and state together

## The app for this lesson

This lesson uses:

`apps/lesson-4-props-and-state-app/`

That app is separate on purpose so students can compare it to Lesson 3.

Lesson 3 focused on component structure.

Lesson 4 keeps that structure, then adds data flow and interaction.

## The clean sentence to say out loud

"Props come into a component. State lives inside a component."

## Another clean sentence

"Props help configure a component. State helps a component change over time."

## Teach props first

Start with the cards that use `TopicCard`.

Point out:

- the same component is rendered more than once
- the text changes because the props change
- the child component receives the values from the parent

## Then teach state

Move to the counters.

Point out:

- both counters use the same component file
- each counter has its own `count` state
- clicking one counter does not change the other

That is an important state idea:

- same component type
- different component instances
- separate state for each instance

## Then teach the combined example

Move to the practice cards.

Point out:

- `title`, `level`, `summary`, and `prompt` come in as props
- `ideaCount` and `isComplete` live inside the component as state
- the component uses both ideas at the same time

## Files to open live

1. `apps/lesson-4-props-and-state-app/src/App.jsx`
2. `apps/lesson-4-props-and-state-app/src/components/HeroSection.jsx`
3. `apps/lesson-4-props-and-state-app/src/components/TopicCard.jsx`
4. `apps/lesson-4-props-and-state-app/src/components/StateCounter.jsx`
5. `apps/lesson-4-props-and-state-app/src/components/PracticeCard.jsx`
6. `apps/lesson-4-props-and-state-app/src/App.css`

## What to point out live

1. `App.jsx` passes props into child components.
2. `TopicCard` only reads props and renders them.
3. `StateCounter` uses `useState` so its count can change.
4. Each `StateCounter` instance has separate state.
5. `PracticeCard` receives props and also owns state.

## Good comparison to Lesson 3

### Lesson 3

- focus on component organization
- components were split into separate files
- props were present, but only lightly

### Lesson 4

- focus on component data
- props are now taught directly
- state is introduced directly
- the difference between them is the star

## Mini exercise

Ask students to:

- change one prop value in `App.jsx`
- change the heading text in `HeroSection.jsx`
- click both counters and explain why their counts differ
- click the practice card buttons and describe what part is state

## Bridge to Lesson 5

The next lesson can focus on event handling and forms, because students now
understand both incoming data and changing local data.
