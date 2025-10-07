# 🌐 REST API — Key Concepts Summary

*Last Updated: October 2025*

This document provides a **professional, GitHub-ready summary** of the most essential concepts in REST API development — ideal for learning, revision, or technical documentation.

---

## 📘 1. What is a REST API?

**REST (Representational State Transfer)** is an **architectural style** for designing networked applications.
A **REST API** allows clients and servers to communicate over HTTP, typically exchanging data in **JSON** format.

* **Client:** Sends a request (e.g., browser, mobile app, Postman).
* **Server:** Processes the request and sends a response.

Example Flow:

```
Client → HTTP Request → Server → JSON Response
```

---

## ⚙️ 2. Core HTTP Methods (CRUD Operations)

| HTTP Method | CRUD Operation | Description                   | Example Endpoint |
| ----------- | -------------- | ----------------------------- | ---------------- |
| **GET**     | Read           | Retrieve data from the server | `/users`         |
| **POST**    | Create         | Add new data to the server    | `/users`         |
| **PUT**     | Update         | Replace an existing resource  | `/users/123`     |
| **PATCH**   | Partial Update | Modify specific fields        | `/users/123`     |
| **DELETE**  | Delete         | Remove a resource             | `/users/123`     |

💡 **CRUD** stands for **Create, Read, Update, Delete** — the four basic operations on resources.

---

## 🧩 3. Features of REST APIs

1. **Stateless:**
   Each client request contains all necessary information. The server doesn’t store session data.

2. **Client-Server Architecture:**
   The client and server are independent, allowing for scalability and modular design.

3. **Cacheable:**
   Responses can be cached to improve performance and reduce server load.

4. **Uniform Interface:**
   REST uses consistent conventions — URL patterns, HTTP methods, and response codes.

5. **Layered System:**
   REST APIs can include multiple layers (load balancers, proxies, gateways) for scalability and security.

---

## 🧾 4. Common HTTP Status Codes

| Code                          | Meaning            | Typical Use            |
| ----------------------------- | ------------------ | ---------------------- |
| **200 OK**                    | Successful request | GET request succeeded  |
| **201 Created**               | Resource created   | POST request succeeded |
| **400 Bad Request**           | Invalid input      | Missing required data  |
| **401 Unauthorized**          | Not authenticated  | Missing/invalid token  |
| **404 Not Found**             | Resource not found | Wrong endpoint or ID   |
| **500 Internal Server Error** | Server issue       | Unexpected error       |

---

## 🔁 5. Idempotence

An **idempotent** operation gives the **same result** no matter how many times it’s executed.

| Method     | Idempotent | Notes                                 |
| ---------- | ---------- | ------------------------------------- |
| **GET**    | ✅          | Safe and repeatable                   |
| **PUT**    | ✅          | Replaces resource with same data      |
| **DELETE** | ✅          | Repeated deletions have no new effect |
| **POST**   | ❌          | Creates new resources each time       |
| **PATCH**  | ⚠️         | Depends on implementation             |

---

## 🛠️ 6. Route Handlers

**Route handlers** define what happens when a specific HTTP request hits a specific endpoint.

Example:

```js
app.get('/users', (req, res) => {
  res.json({ message: 'Returning all users' });
});
```

Organized structure:

```
routes/
├── users.js
├── products.js
└── orders.js
```

---

## 🧠 7. Controllers

Controllers contain the **business logic** — the core functionality that processes requests and prepares responses.

Example:

```js
// controllers/userController.js
exports.getAllUsers = (req, res) => {
  res.json({ message: 'Fetched all users successfully' });
};
```

Organized structure:

```
controllers/
├── userController.js
├── productController.js
└── orderController.js
```

---

## ⚡ 8. Express.js Overview

**Express.js** is a lightweight and fast **Node.js framework** used to build REST APIs.

Key features:

* Simplifies route handling
* Supports middleware
* Handles HTTP requests easily
* Integrates well with databases (MongoDB, SQL)

Example server:

```js
const express = require('express');
const app = express();
app.use(express.json());
app.listen(3000, () => console.log('Server running on port 3000'));
```

---

## 🧪 9. API Testing Tools

Tools for testing endpoints and verifying API responses:

* **Postman** — GUI-based tool for sending requests
* **Insomnia** — lightweight REST client
* **cURL** — command-line request testing tool

---

## 🌍 10. Real-World Applications of REST APIs

| Domain           | Use Case                              | Example            |
| ---------------- | ------------------------------------- | ------------------ |
| **Social Media** | Authentication, posting, data sharing | Facebook Graph API |
| **E-commerce**   | Managing orders, inventory, payments  | Shopify API        |
| **Geolocation**  | Tracking, map integration             | Google Maps API    |
| **Weather**      | Real-time forecasts                   | OpenWeatherMap API |

---

## 🧭 Quick Recap

✅ REST = Architectural style
✅ CRUD = Create, Read, Update, Delete
✅ Stateless = No client state stored
✅ Express.js = Fast Node.js API framework
✅ Idempotence = Repeatable operations with same result

---

**Author:** *Prepared by Njoroge Stephen Kinuthia*
**Last Updated:** *October 2025*

---
