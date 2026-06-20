# React Theme Switcher (Light/Dark Mode)

A simple React + Vite + Tailwind CSS v4 project demonstrating how to implement a **light/dark theme toggle** using the Context API.

## Features

- 🌗 Toggle between Light and Dark mode
- ⚛️ Built with React + Vite
- 🎨 Styled with Tailwind CSS v4
- 🌍 Global theme state managed via React Context API (no prop drilling)
- 💾 Theme applied directly to the `<html>` element via class toggling

## Tech Stack

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [@tailwindcss/vite](https://www.npmjs.com/package/@tailwindcss/vite) plugin

## Project Structure

```
src/
├── components/
│   ├── Card.jsx        # Sample card UI that responds to theme
│   └── ThemeBtn.jsx     # Toggle switch to change theme
├── context/
│   └── theme.js         # Theme context, provider, and custom hook
├── App.jsx               # Root component, holds theme state
├── index.css              # Tailwind import + dark mode variant config
└── main.jsx
```

## How It Works

1. `App.jsx` holds the `themeMode` state (`"light"` or `"dark"`) along with `lightTheme()` and `darkTheme()` functions to update it.
2. These values are shared across the app via `ThemeProvider` (React Context), so any nested component can access/update the theme without prop drilling.
3. A `useEffect` in `App.jsx` watches `themeMode` and adds/removes the corresponding class (`light` / `dark`) on the `<html>` element.
4. Tailwind's `dark:` variant — enabled via a custom variant rule in `index.css` — automatically applies dark-mode styles wherever the `dark` class is present on an ancestor element.
5. `ThemeBtn.jsx` is a toggle switch that calls `lightTheme()` / `darkTheme()` from context when clicked.
6. `Card.jsx` is a sample component that uses Tailwind's `dark:` classes (e.g. `dark:bg-gray-800`) to automatically restyle itself — no extra logic needed.

## Setup & Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd <project-folder>
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open the URL shown in your terminal (usually `http://localhost:5173`).

## Important: Tailwind v4 Dark Mode Setup

Since this project uses **Tailwind CSS v4** (via the `@tailwindcss/vite` plugin), there is **no `tailwind.config.js`** file required by default. Dark mode is enabled directly in CSS.

In `src/index.css`:

```css
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));
```

This line tells Tailwind to apply `dark:` prefixed classes whenever an element (or its ancestor) has the `.dark` class — which is exactly what gets toggled on `<html>` in `App.jsx`.

> ⚠️ If dark mode styles aren't applying, double-check this line exists in your CSS file and restart your dev server after adding it.

## Key Files Explained

### `context/theme.js`
Creates the theme context, exports a renamed `Provider` as `ThemeProvider`, and a custom `useTheme()` hook for easy access in any component.

### `App.jsx`
- Holds the actual `themeMode` state.
- Defines `lightTheme()` / `darkTheme()` to update it.
- Syncs the `<html>` class with `themeMode` via `useEffect`.
- Wraps the app in `ThemeProvider` to share state globally.

### `components/ThemeBtn.jsx`
A toggle switch (styled checkbox) that calls `lightTheme()` or `darkTheme()` based on its checked state.

### `components/Card.jsx`
A simple, presentational card that uses Tailwind `dark:` classes to automatically adapt — demonstrating that consuming components don't need to know about the theme logic directly.

## License

This project is open source and free to use for learning purposes.