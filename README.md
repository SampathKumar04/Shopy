# 🛍️ SHOPY — React E-commerce Website

**SHOPY** is a responsive e-commerce web application built from scratch using **React**. It provides customer authentication, product discovery, category filtering, profile and address management, checkout, order history, and an admin-only product catalog manager.

---

## 📌 Project Overview

SHOPY consists of two parts:

* **Frontend** — React application built and served using Vite.
* **Backend API** — JSON Server REST API that stores application data in `db.json`.

The frontend communicates with the local backend through:

```text
http://localhost:3000
```

Both the frontend and backend must be running to use the complete application.

### Application Architecture

```text
┌──────────────────────────────┐
│        React Frontend        │
│                              │
│  React + Vite + CSS + Axios  │
└──────────────┬───────────────┘
               │
               │ REST API
               ▼
┌──────────────────────────────┐
│        JSON Server API        │
│                              │
│       localhost:3000         │
└──────────────┬───────────────┘
               │
               ▼
┌──────────────────────────────┐
│           db.json            │
│                              │
│ Users • Products • Orders    │
└──────────────────────────────┘
```

---

## 🚀 Features

### 👤 Customer Features

* Responsive marketplace-style interface for desktop, tablet, and mobile.
* Customer signup and login.
* Email format validation.
* Exactly 10 numeric phone digits validation.
* Password validation:

  * Minimum 6 characters.
  * Must contain at least one of `@`, `#`, `%`, or `$`.
* Protected customer routes.
* Product search.
* Category filtering.
* Product details and quantity selection.
* Checkout with automatically populated customer information.
* Saved delivery addresses.
* Add new delivery addresses during checkout.
* Automatically save new checkout addresses to the user's profile after ordering.
* Order history.
* Profile management.
* Multiple saved addresses.
* Logout confirmation dialog.
* Order-success celebration animation.

### 🛠️ Admin Features

* Admin-only route and navigation item.
* Add new products.
* Select an existing product category.
* Create custom categories.
* Delete products.
* Confirmation dialog before deleting products.

---

## 🧰 Technology Stack

| Area          | Technology         | Purpose                                  |
| ------------- | ------------------ | ---------------------------------------- |
| Frontend      | React 19           | Component-based user interface           |
| Build Tool    | Vite 8             | Development server and production builds |
| Routing       | React Router DOM 7 | Public, protected, and admin routes      |
| Styling       | CSS3               | Responsive layouts and UI styling        |
| HTTP Client   | Axios              | REST API communication                   |
| Backend API   | JSON Server        | Local REST API                           |
| Database      | `db.json`          | Local application data storage           |
| Notifications | React Toastify     | Success and error notifications          |
| UI Animation  | React Confetti     | Order-success animation                  |
| Linting       | ESLint             | Code quality and React checks            |
| Fonts         | Google Fonts       | DM Sans and Playfair Display typography  |

---

## 🔌 Backend API

SHOPY uses **JSON Server** as its local REST API.

The server reads and updates:

```text
db.json
```

The API runs on:

```text
http://localhost:3000
```

### API Resources

| Endpoint    | Purpose                                                    |
| ----------- | ---------------------------------------------------------- |
| `/user`     | Customer and admin accounts, profiles, and saved addresses |
| `/products` | Product catalog and categories                             |
| `/orders`   | Customer orders and delivery addresses                     |

The React frontend communicates with these endpoints using **Axios**.

---

## 📂 Project Structure

```text
SHOPY/
│
├── src/
│   ├── components/
│   │   └── Navbar and route guards
│   │
│   ├── pages/
│   │   ├── Home
│   │   ├── Login
│   │   ├── Signup
│   │   ├── Dashboard
│   │   ├── Product Details
│   │   ├── Checkout
│   │   ├── Orders
│   │   ├── Profile
│   │   ├── Success
│   │   └── Admin
│   │
│   ├── styles/
│   │   └── Global and responsive CSS
│   │
│   ├── App.jsx
│   │   └── Application routes
│   │
│   └── main.jsx
│       └── Application entry point
│
├── db.json
│   └── JSON Server data store
│
├── package.json
├── vite.config.js
└── README.md
```

---

## ⚙️ Prerequisites

Install **Node.js** before running the project.

Node.js includes `npm`, which is required to install dependencies and run the application.

Verify the installation:

```bash
node --version
npm --version
```

If both commands return a version number, the environment is ready.

---

# 💻 Run Locally

Follow the steps below after downloading or cloning the repository.

## 1. Open the Project

Navigate to the project directory:

```bash
cd "C:\Users\hp\Desktop\React.js\e-commerce website"
```

> Replace the path with the location where you saved the project.

---

## 2. Install Dependencies

```bash
npm install
```

This installs all packages listed in `package.json`.

You normally only need to run this once after downloading the project, unless the dependencies are changed.

---

## 3. Start the Backend

Open a terminal in the project directory and run:

```bash
npm run backend
```

The JSON Server API will start at:

```text
http://localhost:3000
```

Keep this terminal running.

---

## 4. Start the Frontend

Open a **second terminal** in the same project directory:

```bash
npm run dev
```

Vite will display the local development URL, normally:

```text
http://localhost:5173
```

Open the displayed URL in your browser.

---

## 5. Stop the Application

Press:

```text
Ctrl + C
```

in both terminals to stop the frontend and backend servers.

---

# 🧑‍💻 How to Use

## Customer Flow

1. Open the home page.
2. Select **Create Account**.
3. Register using:

   * Valid email address.
   * 10-digit phone number.
   * Password with at least 6 characters and one of `@`, `#`, `%`, or `$`.
4. Log in using the registered credentials.
5. Open **Products** from the navigation bar.
6. Search for products or filter them by category.
7. Select a product to view its details.
8. Choose the required quantity.
9. Proceed to checkout.
10. Review the automatically populated customer information.
11. Select a saved delivery address.
12. Use **Add New Address** if a new delivery address is required.
13. Place the order.
14. View previous orders from **Orders**.
15. Manage personal information and saved addresses from **Profile**.

New addresses entered during checkout are saved to the user's profile after the order is successfully placed.

---

## 🔐 Admin Flow

1. Log in using the demo admin account.
2. Select **Admin** from the navigation bar.
3. Add a product using the product form.
4. Select an existing category or create a new category.
5. Use **Delete** to remove a product.
6. Confirm the deletion when prompted.

---

# 🛣️ Application Routes

| Route                 | Access     | Description                    |
| --------------------- | ---------- | ------------------------------ |
| `/`                   | Public     | Home page                      |
| `/signup`             | Public     | Customer registration          |
| `/login`              | Public     | Customer and admin login       |
| `/dashboard`          | Logged in  | Product catalog                |
| `/productdetails/:id` | Logged in  | Product details and checkout   |
| `/orders`             | Logged in  | Customer order history         |
| `/profile`            | Logged in  | Personal details and addresses |
| `/success`            | Logged in  | Order confirmation             |
| `/admin`              | Admin only | Product management             |

---

# 📜 Available Scripts

| Command           | Description                             |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Starts the Vite development server      |
| `npm run backend` | Starts JSON Server on port `3000`       |
| `npm run build`   | Creates the production build in `dist/` |
| `npm run preview` | Previews the production build           |
| `npm run lint`    | Runs ESLint                             |

---

# 👨‍💼 Demo Admin Account

| Field    | Value             |
| -------- | ----------------- |
| Email    | `admin@shopy.com` |
| Password | `Admin@123`       |

> **Note:** This account is intended only for local development and demonstration.

---

# ⚠️ Security Notice

SHOPY currently uses **JSON Server** and browser **localStorage** for local development.

Therefore:

* Password storage is not production-grade.
* Authentication is intended for demonstration purposes.
* Role validation is not enforced by a secure backend.
* JSON Server should not be used as the production backend.

A production-ready version should use:

* A real backend such as **Spring Boot**.
* Secure password hashing such as **BCrypt**.
* Server-side authentication and authorization.
* Secure sessions or JWT-based authentication.
* Database-level access control.
* Proper API validation and security.
* HTTPS.
* Production-grade database and infrastructure.

---

# 🔮 Future Improvements

Possible improvements for a production version include:

* Spring Boot backend.
* MySQL or PostgreSQL database.
* Spring Security authentication.
* JWT-based authorization.
* BCrypt password hashing.
* Shopping cart persistence.
* Product reviews and ratings.
* Wishlist functionality.
* Payment gateway integration.
* Order status tracking.
* Product pagination.
* Elasticsearch-based product search.
* Redis caching.
* Admin dashboard with analytics.
* Image upload and cloud storage.
* Docker containerization.
* CI/CD deployment.
* Cloud deployment.

---

## 📄 License

This project was created for **learning, portfolio development, and educational purposes**.
