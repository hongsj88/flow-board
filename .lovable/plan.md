

# Trello-Style Kanban Board

A drag-and-drop Kanban board inspired by the provided design, featuring a dark/gradient aesthetic with full interactivity.

## Design
- **Dark theme** with a purple-to-indigo gradient background matching the reference image
- Semi-transparent dark columns with rounded corners
- Clean card styling with subtle backgrounds
- "Kanban Board" header at the top

## Features

### Columns
- Default columns: **To Do**, **In Progress**, **Done**
- **Add another list** button to create new columns
- Column options menu (⋯) to rename or delete columns

### Cards
- Add cards to any column via the **"+ Add a card"** button
- Edit card text inline
- Delete cards
- Cards display their title text

### Drag & Drop
- Drag cards between columns to change their status
- Drag cards within a column to reorder them
- Smooth drag animations and visual drop indicators

### Data
- All data stored in local state (no backend needed) — works entirely in the browser
- State persisted to localStorage so your board survives page refreshes

