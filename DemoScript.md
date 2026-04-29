# 3-Minute Demo Script

## 0:00 - 0:25 Introduction
Hello, this is my Kanban Task Board project. It is a React-based workflow board where users can manage tasks across Backlog, In Progress, and Shipped columns.

## 0:25 - 0:55 Add Task and Priority
I can create a new task using the task form. While adding the task, I can select High, Medium, or Low priority. Each priority appears with a distinct badge and colored card accent.

## 0:55 - 1:25 Edit, Delete, and Move
Clicking a task title turns it into an editable input. The delete button removes the task, and the Move Back or Move Next buttons shift cards between workflow columns.

## 1:25 - 1:55 Drag and Drop
The board also supports drag-and-drop. I can drag a card from one column to another, and the React state updates automatically.

## 1:55 - 2:25 Search and Persistence
The search bar filters tasks by title. The board also uses localStorage, so tasks remain saved even after refreshing the page.

## 2:25 - 3:00 React Explanation
The application is divided into reusable components such as Header, Form, Column, and Card. The main board state is managed in React and passed to child components using props.
