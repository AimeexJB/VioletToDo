# Violet To-Do

A simple, purple-themed to-do list built as a learning project with React, TypeScript, Vite, and Tailwind CSS.

Violet To-Do lets you write down tasks, organise them by category, and track what you have completed. Your tasks and category choices are saved in your browser, so they remain when you refresh or reopen the app on the same device.

## Features

- Add a task with a category
- Mark tasks as complete or incomplete
- Filter tasks by **All**, **To do**, or **Completed**
- Add, rename, and delete categories
- Reassign tasks to **Today** when a category is deleted
- See a daily completion-progress indicator
- Persist tasks and categories using browser `localStorage`
- Responsive purple, violet, and emerald visual theme

## Built with

- [React](https://react.dev/) for the user interface
- [TypeScript](https://www.typescriptlang.org/) for type safety
- [Vite](https://vite.dev/) for development and production builds
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Lucide](https://lucide.dev/) for icons

## Run locally

First install the dependencies:

```bash
npm install
```

Then start the development server:

```bash
npm run dev
```

Vite will show a local URL—usually `http://localhost:5173`. Open it in your browser. Changes to files in `src` automatically update the page while the server is running.

## Available commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the Vite development server with hot reload. |
| `npm run dev:nodemon` | Starts Vite through Nodemon, watching TypeScript, TSX, and CSS files. |
| `npm run build` | Type-checks the project and creates an optimized production build in `dist`. |
| `npm run preview` | Serves the production build locally after running `npm run build`. |

## Where the main code lives

- `src/App.tsx` contains the React component, task state, category state, and all user interactions.
- `src/index.css` contains the global Tailwind setup and background styling.
- `src/main.tsx` is the app entry point that renders the React app into the page.

## Data storage

The app stores its data in the browser under the local storage keys `violet-tasks` and `violet-categories`. This means data is not shared across devices or browsers, and clearing this website's browser data will reset the list.
