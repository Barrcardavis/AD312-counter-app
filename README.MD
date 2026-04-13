# React Counter Component

This project is a simple React counter application built for the AD312 assignment: **Create a Counter Component with State Management**. It demonstrates how React state updates behave in different scenarios, including batching, delayed updates, and functional state updates.

## 🚀 Features

### ✔ Increment Button
Increases the count by **+1** using a standard state update:
```jsx
setCount(count + 1);

Delay Button
Waits 1 second, then increments the count:

setTimeout(() => setCount(count + 1), 1000);

✔ Twice Button (Demonstrates React Batching)
Calls setCount(count + 1) twice, but React batches updates, so the count only increases once.

✔ Correct Twice Button (Fixes Batching)
Uses the functional updater to correctly increment twice:

setCount(c => c + 1);
setCount(c => c + 1);

✔ Reset Button
Resets the count back to 0.

🎨 Styling
The app includes a custom card-style layout with Material-inspired buttons:

Rounded corners

Soft shadows

Hover/active transitions

Button borders

Clean centered layout

All styling is located in Counter.css.

src/
  Counter.jsx
  Counter.css
  App.jsx
  main.jsx
index.html
package.json
vite.config.js

🧪 How to Run
Install dependencies:

npm install

Start the dev server:

npm run dev

Then open:

http://localhost:5173

📚 What This Project Demonstrates
This assignment shows:

How React state updates work

Why multiple updates may not behave as expected

How batching affects state

How to use functional updates to avoid stale values

How to manage UI state cleanly in a component

📝 Instructor Notes
This project fulfills the requirements of the AD312 Counter Component assignment, including:

State initialization

Multiple update types

Demonstration of batching behavior

Correct functional updates

Clean UI and component structure

Clear documentation
