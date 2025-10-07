# 📁 Routes Folder Documentation

This directory contains all the **Express route handlers** used in the application. Each route file defines the **API endpoints** for a specific resource — such as users, products, and orders — and connects them to their corresponding **controller functions** that handle the business logic.

---

## 📂 Folder Overview

```
routes/
├── users.js
├── products.js
└── orders.js
```

Each file in this folder exports an **Express Router** that defines HTTP request endpoints (`GET`, `POST`, `PUT`, `DELETE`) for a particular resource type.

---

## 🧩 What Are Route Handlers?

In Express.js, **route handlers** are functions that respond to specific HTTP requests sent to defined paths (URLs).
They serve as the *entry point* for any request in your API — deciding **which controller function** to call and **what response** to send back to the client.

For example:

```js
router.get('/', userController.getUsers);
```

* `router.get()` defines a route for HTTP GET requests.
* `'/'` is the endpoint (e.g., `/users`).
* `userController.getUsers` is the function that executes when this endpoint is hit.

---

## 🧭 Purpose of Each Route File

### 1. `users.js`

Handles all endpoints related to **user management**, such as retrieving, creating, updating, and deleting users.

#### Example Endpoints

| HTTP Method | Endpoint     | Description             |
| ----------- | ------------ | ----------------------- |
| GET         | `/users/`    | Fetch all users         |
| POST        | `/users/`    | Create a new user       |
| PUT         | `/users/:id` | Update an existing user |
| DELETE      | `/users/:id` | Remove a user by ID     |

#### Example Code

```js
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.get('/', userController.getUsers);
router.post('/', userController.createUser);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);

module.exports = router;
```

---

### 2. `products.js`

Defines endpoints for **product management** — creating, listing, updating, and deleting products.

#### Example Endpoints

| HTTP Method | Endpoint        | Description            |
| ----------- | --------------- | ---------------------- |
| GET         | `/products/`    | Fetch all products     |
| POST        | `/products/`    | Create a new product   |
| PUT         | `/products/:id` | Update a product by ID |
| DELETE      | `/products/:id` | Delete a product by ID |

#### Example Code

```js
const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

router.get('/', productController.getProducts);
router.post('/', productController.createProduct);
router.put('/:id', productController.updateProduct);
router.delete('/:id', productController.deleteProduct);

module.exports = router;
```

---

### 3. `orders.js`

Handles all endpoints related to **order management**, including creating, viewing, updating, and deleting orders.

#### Example Endpoints

| HTTP Method | Endpoint      | Description              |
| ----------- | ------------- | ------------------------ |
| GET         | `/orders/`    | Fetch all orders         |
| POST        | `/orders/`    | Create a new order       |
| PUT         | `/orders/:id` | Update an existing order |
| DELETE      | `/orders/:id` | Delete an order by ID    |

#### Example Code

```js
const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

router.get('/', orderController.getOrders);
router.post('/', orderController.createOrder);
router.put('/:id', orderController.updateOrder);
router.delete('/:id', orderController.deleteOrder);

module.exports = router;
```

---

## 🔗 How Routes Connect to Controllers

Each route imports its corresponding controller file from the `controllers/` directory.
This separation of concerns allows for **clean, maintainable, and scalable** code.

For instance, in `users.js`:

```js
const userController = require('../controllers/userController');
```

This means that the logic for creating or updating a user is defined in `userController.js`, not inside the route file — making it easier to test and modify independently.

---

## 🧠 Key Design Principles

1. **Separation of Concerns**

   * Routes handle API paths and HTTP verbs.
   * Controllers handle business logic and data processing.

2. **Scalability**

   * Adding a new resource (e.g., `categories`) only requires creating `categories.js` and its corresponding controller.

3. **Readability & Maintainability**

   * Each route file serves a single purpose, improving developer understanding and reducing bugs.

4. **RESTful Structure**

   * The routes follow REST conventions, making the API predictable and standard.

---

## 🚀 Adding a New Route Module

To add a new feature (e.g., `categories`):

1. Create a new route file:
   `routes/categories.js`
2. Create a matching controller:
   `controllers/categoryController.js`
3. Add the route in `server.js`:

   ```js
   const categoryRoutes = require('./routes/categories');
   app.use('/categories', categoryRoutes);
   ```
4. Start your server and test using Postman or cURL.

---

## 🧪 Testing Routes

You can test routes using **Postman**, **Insomnia**, or any HTTP client.

Example test for `/users`:

* **GET** → `http://localhost:3000/users`
* **POST** → `http://localhost:3000/users` with JSON body:

  ```json
  {
    "name": "John Doe",
    "email": "john@example.com"
  }
  ```

Expected Response:

```json
{
  "message": "User created",
  "user": {
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

---

## 🧾 Summary

| File          | Responsibility                                                        |
| ------------- | --------------------------------------------------------------------- |
| `users.js`    | Defines all `/users` routes and connects to `userController.js`       |
| `products.js` | Defines all `/products` routes and connects to `productController.js` |
| `orders.js`   | Defines all `/orders` routes and connects to `orderController.js`     |

Each route file is **modular**, **self-contained**, and **controller-driven**, ensuring that the application remains organized and easy to extend.

---

**Author:** Stephen kinuthia
**Project:** Node.js Express API – Route Handlers
**Last Updated:** October 2025
