# React Blog

A small blog-style web application built with React, Vite, TypeScript, Tailwind CSS, React Router, and Axios. It fetches posts from JSONPlaceholder, supports viewing post details, displays author names, and includes a search filter.

## Features
- **Posts list** with title, excerpt, and Read More
- **Post details** page with full body and author name
- **Search** posts by title
- **Loading & error** states
- **Responsive** UI with Tailwind CSS

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Install
```bash
npm install
```

### Run dev server
```bash
npm run dev
```

Open the URL printed in your terminal (usually http://localhost:5173).

## Project Structure
- `src/App.tsx` base layout and shell
- `src/router.tsx` routes
- `src/pages/Home.tsx` posts list page with search
- `src/pages/PostDetails.tsx` details page with author fetch
- `src/components/PostCard.tsx` post card component
- `src/components/SearchBar.tsx` search input
- `src/api/*` Axios client and API helpers
- `src/types/*` shared TypeScript types
- `src/index.css` Tailwind base styles

## API
- Posts: https://jsonplaceholder.typicode.com/posts
- Users: https://jsonplaceholder.typicode.com/users/{userId}

## Notes
- This project uses **React 18**, **React Router v6**, **TypeScript**, **Tailwind CSS**, and **Vite**.
- Adjust styling as desired; Tailwind utilities are in use for a clean and modern layout.
