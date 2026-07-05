# 🛒 Shopping Cart App

A full-stack Shopping Cart application built with **React** (frontend) and **Node.js + Express** (backend).  
This project was developed as part of the Prescient Technologies assignment.


## ✨ Features

- 📋 View all shopping cart items
- ➕ Add new items with name and price
- ✏️ Edit existing items inline
- 🗑️ Delete items from the cart
- 💰 Real-time total price calculation
- 🔗 Frontend communicates with backend via REST API

---

## 🛠️ Tech Stack

| Layer     | Technology                  |
|-----------|-----------------------------|
| Frontend  | React 19, Vite, Axios       |
| Backend   | Node.js, Express 5          |
| Styling   | Vanilla CSS                 |
| Dev Tools | Nodemon, Oxlint             |

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:
- [Node.js](https://nodejs.org/) (v18 or higher)
- npm (comes with Node.js)

---

### 1. Clone the Repository

```bash
git clone https://github.com/Mayur7030/shopping-cart-app.git
cd shopping-cart-app
```

---

### 2. Start the Backend

```bash
cd backend
npm install
npm start
```

> Backend runs at: **http://localhost:5000**

---

### 3. Start the Frontend

Open a **new terminal**, then:

```bash
cd frontend
npm install
npm start
```

> Frontend runs at: **http://localhost:5173**

---

## 🔌 API Endpoints

| Method | Endpoint          | Description        |
|--------|-------------------|--------------------|
| GET    | `/api/items`      | Get all items      |
| POST   | `/api/items`      | Add a new item     |
| PUT    | `/api/items/:id`  | Update an item     |
| DELETE | `/api/items/:id`  | Delete an item     |

---

## 📝 Notes

- Data is stored **in-memory** on the backend — it resets on every server restart.
- For development with auto-reload, use `npm run dev` in the backend instead of `npm start`.

---

## 👤 Author

**Mayur Pawar**  
📧 pawarmr9999@gmail.com  
🔗 [GitHub](https://github.com/Mayur7030)

Active mail id - react.mayurpawar@gmail.com
