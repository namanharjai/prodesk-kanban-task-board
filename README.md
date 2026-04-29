# Kanban Task Board

A premium dark-mode Kanban board built with React. The app allows users to create, prioritize, edit, delete, search, move, and drag tasks across a clean three-stage workflow.

## Features

- Three workflow columns: Backlog, In Progress, and Shipped
- Add new tasks with priority selection
- Priority badges and colored card accents
- Inline task editing
- Delete task action
- Move task buttons for simple navigation
- Drag-and-drop task movement
- Search filtering by task name
- localStorage persistence after refresh
- Responsive dark SaaS-style interface
- Vercel-ready configuration

## Tech Stack

- React
- Vite
- dnd-kit
- CSS3
- localStorage

## Folder Structure

```text
src/
  components/
    BoardColumn.jsx
    BoardHeader.jsx
    TaskCard.jsx
    TaskDragPreview.jsx
    TaskForm.jsx
  data/
    boardConfig.js
  utils/
    boardHelpers.js
    boardStorage.js
  App.jsx
  main.jsx
  index.css
```

## Run Locally

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
```

## Deploy to Vercel

1. Push the project to GitHub.
2. Import the repository on Vercel.
3. Keep the framework preset as Vite.
4. Use the build command `npm run build`.
5. Use `dist` as the output directory.

## Submission Notes

This project demonstrates React component structure, state management, props, drag-and-drop interaction, local browser persistence, and polished UI implementation.
