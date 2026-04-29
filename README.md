# 🚀 Dynamic Multi-Category Catalog

A responsive web application that dynamically renders a multi-category product catalog using structured JSON data. Built as part of a frontend developer assignment to demonstrate scalable UI design, dynamic rendering, and clean component architecture.

---

## 📌 Features

* 📂 **Category-Based Organization**
  Items are grouped and displayed under their respective categories (Cars, Bikes, Phones, Computers).

* 🧭 **Sticky Category Navigation**
  Smooth scroll navigation to quickly jump between categories.

* 🧩 **Dynamic Item Rendering**
  Item details are generated dynamically by iterating over the `itemprops` array — no hardcoded fields.

* 🖼️ **Interactive Item Cards**

  * Clickable cards with keyboard accessibility
  * Lazy-loaded images with fallback handling
  * Category-based color theming

* 📱 **Fully Responsive Design**
  Optimized for mobile, tablet, and desktop using CSS Grid and Flexbox.

* ⚠️ **Error Handling**
  Graceful fallback for missing items (404 state).

---

## 🛠️ Tech Stack

* **React (Vite)**
* **React Router**
* **Material UI (MUI)**
* **CSS Modules**

---

## 📁 Project Structure

```
src/
 ├── components/
 │    ├── Header/
 │    ├── CategorySection/
 │    ├── ItemCard/
 │
 ├── pages/
 │    ├── Home.jsx
 │    ├── ItemDetail.jsx
 │
 ├── data/
 │    ├── items.json
 │
 ├── utils/
 │    ├── helpers.js
```

---

## ⚙️ Installation & Setup

1. Clone the repository:

```bash
git clone https://github.com/amritraj999/dynamic-multi-category-catalog
```

2. Navigate to the project directory:

```bash
cd DMC
```

3. Install dependencies:

```bash
npm install
```

4. Run the development server:

```bash
npm run dev
```

---

## 🧠 Approach

The application is designed with a **component-based architecture** to ensure reusability and scalability.

* Data is parsed from a JSON file and grouped by category using utility functions.
* The home page renders category sections dynamically based on grouped data.
* Each item card navigates to a detail page using a slug-based routing system.
* The detail page dynamically renders all item specifications using array iteration, making the UI adaptable to different data structures.

---

## ⏱️ Time Taken

Approximately **6 hours**, including:

* Planning & UI design
* Component development
* Responsiveness & testing

---

## 🎯 Key Highlights

* Clean and modular code structure
* Dynamic UI rendering (no hardcoding)
* Accessibility considerations (keyboard navigation)
* Smooth user experience with intuitive navigation

---

## 🙌 Author

**Amrit Raj**

---
