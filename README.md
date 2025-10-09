# Atomic Task Manager

This project is a code test for Atomic. It works as a task manager system with full crud.

## Installation

To install the application upon cloning please use:

```js
npm install
```

or

```js
yarn
```

## Starting the project

To start the project locally please enter into the terminal:

```js
npm run dev
```

or

```js
yarn dev
```

## Unit Tests

To run the unit tests, please use

```js
npm run test
```

or

```js
yarn test
```

Unit tests have been written using vitest and react-testing-library
We currently have tests set up for an example component and accompanying hook:
TaskList.tsx
useTaskList.ts

## e2e Tests

To run the e2e tests, please use

```js
npm run e2e
```

or

```js
yarn e2e
```

Cypress has been used for e2e tests and has 3 tests:
Loading of the home page,
Clicking the add button and navigating to the add task page,
The full add task flow including adding a task and viewing in list.

## Notes

Accompanying notes for reference and in relation to decisions made.

## Styling and Accessibility

I have opted for Material-ui components for this project.
Material-ui offers responsive first components and has some built in a11y accessibility features such as keyboard navigation.
I have also added aria tags where applicable.

## Performance

I have added lazy loading to the add and edit pages in order to increase performance.

## State Management

I have utilized local state management using useState as well as Zustand for app wide state management.
Zustand is lightweight and allows for persistence and does not require wrapping everything in providers.
I did originally use persistence as a means to pass data between pages and to stop loading times but changed my mind and used the api as the source of truth for reconciliation.
As such it will now fetch the data on each page load and show a loading component.

## Other

Due to StrictMode being applied to development it will make each call twice.
This causes the toast message to fire twice when visiting a task edit page which does not exist.
This would not be an issue in production.

I also added a minor animation to tasks that get deleted from the task list.
However in order to make it work in material-ui i needed to use useRef and createRef as it had issues around accessing dom items.
I also attempted to use collapse but that required extra state values and setting at different times which felt redundant.

## Ai usage

Other than github copilot built into vs code i only used ai alongside stackoverflow to find remedies for the troublesome task list deletion animation.
