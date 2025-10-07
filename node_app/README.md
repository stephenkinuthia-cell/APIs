# 🚀 Node-App – RESTful API with Express.js

This project is a clean and modular **Node.js + Express.js REST API** boilerplate designed for easy scalability and professional best practices.
It follows the **MVC (Model–View–Controller)** architecture — separating **routing**, **logic**, and **application entry** into distinct layers.

---

## 🧱 Project Structure

```
node-app/
│
├── controllers/
│   ├── userController.js
│   ├── productController.js
│   └── orderController.js
│
├── routes/
│   ├── users.js
│   ├── products.js
│   └── orders.js
│
├── package.json
└── server.js
```

### 📁 Folder Overview

| Folder/File    | Description                                                                |
| -------------- | -------------------------------------------------------------------------- |
| `controllers/` | Contains all logic for handling requests and responses (business logic).   |
| `routes/`      | Defines API endpoints and maps them to corresponding controller functions. |
| `server.js`    | Main entry point — starts the Express server and connects route modules.   |
| `package.json` | Manages dependencies and project metadata.                                 |

---

## ⚙️ 1. Installation & Setup

### Prerequisites

Ensure you have installed:

* [Node.js](https://nodejs.org/) (v16 or later)
* npm (Node Package Manager)

### Steps

1. **Clone or create the project folder**

   ```bash
   mkdir node-app
   cd node-app
   ```

2. **Initialize the project**

   ```bash
   npm init -y
   ```

3. **Install dependencies**

   ```bash
   npm install express
   ```

4. **Start the server**

   ```bash
   node server.js
   ```

5. **Verify it’s running**
   Open your browser or API client (e.g., Postman) and visit:

   ```
   http://localhost:3000
   ```

---

## 🌐 2. API Overview

This API supports CRUD operations (Create, Read, Update, Delete) for three resources:

| Resource | Example Route | Description            |
| -------- | ------------- | ---------------------- |
| Users    | `/users`      | Manage users           |
| Products | `/products`   | Manage products        |
| Orders   | `/orders`     | Manage customer orders |

---

## 🧩 3. File-by-File Explanation

### `server.js`

* Imports Express
* Initializes middleware (`express.json()`)
* Registers route modules for `/users`, `/products`, and `/orders`
* Starts the HTTP server

**Example:**

```js
const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// Import route modules
const userRoutes = require('./routes/users');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');

// Mount routes
app.use('/users', userRoutes);
app.use('/products', productRoutes);
app.use('/orders', orderRoutes);

app.listen(port, () => {
    console.log(`✅ Server running at http://localhost:${port}`);
});
```

---

### `routes/`

Each route file defines endpoints for a specific resource and connects them to corresponding controller functions.

**Example (routes/users.js):**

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

### `controllers/`

Each controller contains the logic that executes when a route is hit — typically reading data from `req.body`, performing validation, or returning a response.

**Example (controllers/userController.js):**

```js
exports.getUsers = (req, res) => {
    res.json({ message: 'Returning list of users' });
};

exports.createUser = (req, res) => {
    const newUser = req.body;
    res.json({ message: 'User created', user: newUser });
};

exports.updateUser = (req, res) => {
    const userId = req.params.id;
    const updatedUser = req.body;
    res.json({ message: `User with ID ${userId} updated`, updatedUser });
};

exports.deleteUser = (req, res) => {
    const userId = req.params.id;
    res.json({ message: `User with ID ${userId} deleted` });
};
```

---

## 🔗 4. Example API Endpoints

| HTTP Method | Endpoint     | Description         | Sample Response                                |
| ----------- | ------------ | ------------------- | ---------------------------------------------- |
| **GET**     | `/users`     | Retrieve all users  | `{ "message": "Returning list of users" }`     |
| **POST**    | `/users`     | Create a new user   | `{ "message": "User created", "user": {...} }` |
| **PUT**     | `/users/:id` | Update a user by ID | `{ "message": "User with ID 1 updated" }`      |
| **DELETE**  | `/users/:id` | Delete a user by ID | `{ "message": "User with ID 1 deleted" }`      |

✅ Similar routes and responses exist for `/products` and `/orders`.

---

## 🧠 5. Architecture Highlights

### MVC Structure

* **Model** → (to be added later for database integration)
* **View** → (not applicable for APIs)
* **Controller** → Handles request logic
* **Route** → Defines API endpoints

### Key Design Benefits

| Benefit                    | Description                                             |
| -------------------------- | ------------------------------------------------------- |
| **Separation of Concerns** | Routes handle HTTP mapping; controllers handle logic.   |
| **Scalability**            | Easily add new modules (e.g., `categories`, `reviews`). |
| **Maintainability**        | Organized structure simplifies debugging and updates.   |
| **Reusability**            | Controller functions can serve multiple routes.         |

---

## 🧪 6. Testing the API

Use **Postman**, **Insomnia**, or **cURL** to test endpoints.

### Example: Create a User

**Request:**

```
POST http://localhost:3000/users
```

**Body:**

```json
{
  "name": "John Doe",
  "email": "john@example.com"
}
```

**Response:**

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

## 🧰 7. Useful Scripts

You can add scripts to your `package.json` for easier execution:

```json
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js"
}
```

Then run:

```bash
npm run dev
```

(Ensure `nodemon` is installed globally or as a dev dependency.)

---

## 🔧 8. Next Steps (Recommended Enhancements)

| Feature                   | Description                                                  |
| ------------------------- | ------------------------------------------------------------ |
| **Add Models**            | Integrate a database (e.g., MongoDB, PostgreSQL, MySQL).     |
| **Add Validation**        | Use middleware such as `express-validator` for input checks. |
| **Error Handling**        | Centralize error responses using Express middleware.         |
| **Authentication**        | Implement JWT or session-based login system.                 |
| **Environment Variables** | Use `.env` files and `dotenv` package for configuration.     |

---

## 📚 9. Learning Resources

* [Express.js Official Documentation](https://expressjs.com/)
* [Node.js Docs](https://nodejs.org/en/docs)
* [REST API Design Guidelines](https://restfulapi.net/)
* [Postman for API Testing](https://www.postman.com/)

---

## 🧾 Summary

| Layer            | Purpose                                                 |
| ---------------- | ------------------------------------------------------- |
| **server.js**    | Entry point that configures and runs the Express server |
| **routes/**      | Defines endpoints and maps them to controllers          |
| **controllers/** | Implements request handling logic                       |
| **package.json** | Tracks dependencies and npm scripts                     |

---

## 👨‍💻 Author & Version

**Author:** Stephen Kinuthia
**Version:** 1.0.0
**Last Updated:** October 2025
**License:** MIT

---

> 💡 This README serves as both a **developer guide** and **technical documentation** for your Node.js REST API project.
> It’s designed to help new contributors, learners, and maintainers understand the entire system at a glance.
