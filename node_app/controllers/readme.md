# 🧠 Controllers Folder Documentation

This directory contains all the **controller files** that define the business logic of the application.
Each controller acts as the **brain** of a specific resource — such as Users, Products, or Orders — by handling incoming data, processing it, and returning appropriate responses to clients.

---

## 📂 Folder Overview

```
controllers/
├── userController.js
├── productController.js
└── orderController.js
```

Each controller file corresponds directly to a route file in the `routes/` folder.

For example:

* `routes/users.js` → `controllers/userController.js`
* `routes/products.js` → `controllers/productController.js`
* `routes/orders.js` → `controllers/orderController.js`

---

## 🧩 What Are Controllers?

In the **Model-View-Controller (MVC)** architecture, **controllers** serve as the middle layer between:

* **Routes** (which define API endpoints)
* **Models** (which handle database logic, if implemented)

Controllers:

* Receive HTTP requests from routes
* Process the request (validate input, apply logic)
* Communicate with the database or other services (optional)
* Send structured JSON responses back to the client

---

## ⚙️ 1. `userController.js`

Handles all **user-related logic** such as fetching, creating, updating, and deleting users.

#### Example Code

```js
// controllers/userController.js

// GET - Retrieve all users
exports.getUsers = (req, res) => {
    res.json({ message: 'Returning list of users' });
};

// POST - Create new user
exports.createUser = (req, res) => {
    const newUser = req.body;
    res.json({ message: 'User created', user: newUser });
};

// PUT - Update user by ID
exports.updateUser = (req, res) => {
    const userId = req.params.id;
    const updatedUser = req.body;
    res.json({ message: `User with ID ${userId} updated`, updatedUser });
};

// DELETE - Delete user by ID
exports.deleteUser = (req, res) => {
    const userId = req.params.id;
    res.json({ message: `User with ID ${userId} deleted` });
};
```

#### Responsibilities

| Function       | Description                                |
| -------------- | ------------------------------------------ |
| `getUsers()`   | Returns all existing users                 |
| `createUser()` | Creates a new user from request body       |
| `updateUser()` | Updates user details using an ID parameter |
| `deleteUser()` | Deletes a user based on provided ID        |

---

## ⚙️ 2. `productController.js`

Manages all **product-related operations**, such as adding, updating, and retrieving products.

#### Example Code

```js
// controllers/productController.js

exports.getProducts = (req, res) => {
    res.json({ message: 'Returning list of products' });
};

exports.createProduct = (req, res) => {
    const newProduct = req.body;
    res.json({ message: 'Product created', product: newProduct });
};

exports.updateProduct = (req, res) => {
    const productId = req.params.id;
    const updatedProduct = req.body;
    res.json({ message: `Product with ID ${productId} updated`, updatedProduct });
};

exports.deleteProduct = (req, res) => {
    const productId = req.params.id;
    res.json({ message: `Product with ID ${productId} deleted` });
};
```

#### Responsibilities

| Function          | Description                       |
| ----------------- | --------------------------------- |
| `getProducts()`   | Retrieves all available products  |
| `createProduct()` | Adds a new product record         |
| `updateProduct()` | Updates an existing product by ID |
| `deleteProduct()` | Removes a product by ID           |

---

## ⚙️ 3. `orderController.js`

Handles all **order management logic**, including order creation, updates, and retrieval.

#### Example Code

```js
// controllers/orderController.js

exports.getOrders = (req, res) => {
    res.json({ message: 'Returning list of orders' });
};

exports.createOrder = (req, res) => {
    const newOrder = req.body;
    res.json({ message: 'Order created', order: newOrder });
};

exports.updateOrder = (req, res) => {
    const orderId = req.params.id;
    const updatedOrder = req.body;
    res.json({ message: `Order with ID ${orderId} updated`, updatedOrder });
};

exports.deleteOrder = (req, res) => {
    const orderId = req.params.id;
    res.json({ message: `Order with ID ${orderId} deleted` });
};
```

#### Responsibilities

| Function        | Description                          |
| --------------- | ------------------------------------ |
| `getOrders()`   | Returns a list of all orders         |
| `createOrder()` | Creates a new order                  |
| `updateOrder()` | Updates details of an existing order |
| `deleteOrder()` | Deletes an order by ID               |

---

## 🔗 Connection Between Controllers and Routes

Each controller file is imported into its corresponding route file like this:

```js
const userController = require('../controllers/userController');
```

The routes then call specific controller functions depending on the HTTP method and endpoint:

```js
router.post('/', userController.createUser);
```

This structure ensures:

* Routes focus only on *defining endpoints*
* Controllers focus only on *handling logic*

---

## 🧱 Design Principles

| Principle                  | Description                                                                        |
| -------------------------- | ---------------------------------------------------------------------------------- |
| **Separation of Concerns** | Keeps API clean by isolating business logic from route definitions.                |
| **Modularity**             | Each controller handles only one entity, making debugging and maintenance easier.  |
| **Reusability**            | Controller functions can be reused in multiple routes or integrated with services. |
| **Scalability**            | Adding new features only requires adding new controllers and route files.          |

---

## 🚀 How to Add a New Controller

If you add a new feature (e.g., “Categories”):

1. Create a new file under `controllers/`:

   ```bash
   controllers/categoryController.js
   ```

2. Define functions for CRUD operations:

   ```js
   exports.getCategories = ...
   exports.createCategory = ...
   exports.updateCategory = ...
   exports.deleteCategory = ...
   ```

3. Create a corresponding route file (`routes/categories.js`) and import the controller:

   ```js
   const categoryController = require('../controllers/categoryController');
   ```

4. Register it in `server.js`:

   ```js
   const categoryRoutes = require('./routes/categories');
   app.use('/categories', categoryRoutes);
   ```

---

## 🧪 Testing Example (for Users Controller)

**POST Request:**

```
POST http://localhost:3000/users
```

**Body (JSON):**

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com"
}
```

**Expected Response:**

```json
{
  "message": "User created",
  "user": {
    "name": "Jane Doe",
    "email": "jane@example.com"
  }
}
```

---

## 🧾 Summary

| Controller             | Purpose                       |
| ---------------------- | ----------------------------- |
| `userController.js`    | Handles user-related logic    |
| `productController.js` | Handles product-related logic |
| `orderController.js`   | Handles order-related logic   |

Each controller is designed to **manage one domain area** efficiently and works closely with its route file to ensure clean, maintainable API architecture.

---

**Author:** Stephen Kinuthia
**Project:** Node.js Express API – Controllers Layer
**Last Updated:** October 2025
