# Week 3 Activity and Assignment Explanation

## Activity: Create React App Setup Task
I initialized this project using Create React App.

Folder structure overview:
- `public/`: Contains static files and HTML template used at build/runtime.
- `src/`: Contains React source code for components and application logic.
- `package.json`: Stores scripts (`start`, `build`, `test`) and dependencies.
- `node_modules/`: Contains installed npm packages.

The file `project_structure.txt` includes a concise structure summary for submission.

## Assignment: Dynamic Content Mini Project
The mini project is implemented in `src/App.js`.

What it does:
- Displays product data dynamically.
- Uses React `useState` to manage selected category.
- Filters products in real-time when category buttons are clicked.
- Shows stock status and pricing for each product card.

Method of dynamic rendering:
- Product cards are generated using `map()`.
- State-driven filtering updates the UI without page reload.

## Output Preview Guidance
To preview output:
1. Run `npm start` in the project folder.
2. Open the displayed localhost URL in browser.
3. Capture screenshot of the rendered dashboard with category filters and product cards.