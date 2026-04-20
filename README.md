# 🍽️ Recipe Gallery App

## 📌 Overview

This project is an interactive Recipe Gallery built using React and Vite. It allows users to browse through a collection of recipes one at a time using "Next" and "Previous" navigation buttons. The application demonstrates the use of React state to dynamically update content based on user interaction.

---

## 🎯 Features

- Display one recipe at a time (image, title, and ingredients)
- Navigate through recipes using:
  - **Next** button
  - **Previous** button

- Boundary checks:
  - Prevents navigating before the first recipe
  - Prevents navigating past the last recipe

- Responsive and visually styled recipe cards
- Smooth user interaction using React `useState`

---

## 🛠️ Technologies Used

- React (with Hooks)
- Vite
- JavaScript (ES6+)
- CSS (inline styling + animations)

---

## 🚀 How to Run the Project

1. Clone the repository:

```bash
git clone https://github.com/nhapham03/InteractiveRecipeGalleryReact.git
```

2. Navigate into the project folder:

```bash
cd recipe-gallery
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open your browser and go to:

```
http://localhost:5173
```

---

## 🧪 Test Cases

### ✅ Normal Cases

1. Clicking **Next** moves to the next recipe
2. Clicking **Previous** moves to the previous recipe
3. Navigating through multiple recipes updates content correctly

### ⚠️ Edge Cases

1. Clicking **Previous** on the first recipe does nothing (boundary check)
2. Clicking **Next** on the last recipe does nothing (boundary check)
3. Navigation buttons are disabled at boundaries

---

## 🎥 Demo Video

👉 https://youtu.be/SbnNG9X_nYg

---

## 📂 Project Structure

```
src/
 ├── assets/        # Recipe images
 ├── Gallery.jsx    # Main gallery component
 ├── App.jsx
 └── main.jsx
```

---

## 💡 Key Concepts Demonstrated

- React `useState` for dynamic UI updates
- Conditional rendering
- Event handling in React
- Index-based navigation with boundary checks

---

## 👤 Author

Nha Pham

---
