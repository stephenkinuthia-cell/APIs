# 🌐 REST API Introduction
---

## 📘 What is a REST API?

**REST API** stands for **Representational State Transfer API**.
It is an **Application Programming Interface (API)** that allows communication between different systems over the internet using standard **HTTP methods**.

REST APIs enable clients (like web browsers or mobile apps) to **send requests** and **receive responses** from servers — typically in **JSON format**.

---

### ⚙️ How REST Works

1. A **client** sends a request to a **server** using a specific URL (called an endpoint).
2. The **server** processes the request and sends back a **response**, which may include data in formats like JSON, XML, HTML, or images.
3. REST APIs commonly use **CRUD operations** (Create, Read, Update, Delete) to manage resources.

> **Note:**
> REST is an **architectural style** for building APIs, while **HTTP** is the protocol used for data transfer.
> REST defines *how* APIs should behave; HTTP defines *how* data is communicated.

---

## 🔤 Common HTTP Methods Used in REST APIs

In REST-based architectures, five HTTP methods are most common: **GET**, **POST**, **PUT**, **PATCH**, and **DELETE**.
Each corresponds to a CRUD operation.

| HTTP Method | CRUD Operation | Description                          |
| ----------- | -------------- | ------------------------------------ |
| **POST**    | Create         | Add a new resource                   |
| **GET**     | Read           | Retrieve a resource                  |
| **PUT**     | Update/Replace | Modify or replace an entire resource |
| **PATCH**   | Partial Update | Modify only specific fields          |
| **DELETE**  | Delete         | Remove a resource                    |

---

### 🟢 **1. GET Method**

Used to **retrieve data** from the server.

**Example:**

```http
GET /users/123
```

Fetches details of the user with ID **123**.

* **Success Response:** HTTP 200 (OK)
* **Error Response:** 404 (Not Found), 400 (Bad Request)

**Key Property:** Safe and idempotent (repeated requests do not change data).

---

### 🟣 **2. POST Method**

Used to **create** new resources on the server.

**Example:**

```http
POST /users
{
  "name": "Anjali",
  "email": "gfg@example.com"
}
```

Creates a new user record.

* **Success Response:** HTTP 201 (Created)
* **Header:** `Location` → URL of the new resource

**Key Property:** Not idempotent (multiple identical requests create multiple records).

---

### 🔵 **3. PUT Method**

Used to **update or create** a resource by replacing the entire content.

**Example:**

```http
PUT /users/123
{
  "name": "Anjali",
  "email": "gfg@example.com"
}
```

Replaces the entire user record with the given data or creates it if it doesn’t exist.

**Key Property:** Idempotent (repeated requests yield the same result).

---

### 🟠 **4. PATCH Method**

Used to **partially update** an existing resource.

**Example:**

```http
PATCH /users/123
{
  "email": "new.email@example.com"
}
```

Updates only the email field of the user with ID **123**.

#### 🔍 PUT vs PATCH

| Feature           | PUT                      | PATCH                   |
| ----------------- | ------------------------ | ----------------------- |
| **Operation**     | Replaces entire resource | Updates specific fields |
| **Data Required** | Full object              | Partial object          |
| **Idempotence**   | Yes                      | Not always              |
| **Example Use**   | Replace profile          | Update email only       |

---

### 🔴 **5. DELETE Method**

Used to **remove** a resource identified by its URI.

**Example:**

```http
DELETE /users/123
```

Deletes the user with ID **123**.

* **Success Response:** HTTP 200 (OK) or 204 (No Content)

**Key Property:** Idempotent (deleting the same resource multiple times yields the same result).

---

## 🔁 **Idempotence in HTTP Methods**

An **idempotent** method means multiple identical requests have **no additional effect** after the first request.

| Method | Idempotent   | Example                              |
| ------ | ------------ | ------------------------------------ |
| GET    | ✅ Yes        | Repeated reads don’t change data     |
| PUT    | ✅ Yes        | Multiple updates give same result    |
| DELETE | ✅ Yes        | Multiple deletions give same outcome |
| POST   | ❌ No         | Each creates a new resource          |
| PATCH  | ⚠️ Sometimes | Depends on implementation            |

---

## ⚡ Features of REST APIs

| Feature                        | Description                                                                         | Benefit                                   |
| ------------------------------ | ----------------------------------------------------------------------------------- | ----------------------------------------- |
| **Stateless**                  | Each request includes all info needed to process it; server stores no session data. | Simplifies scaling and reliability.       |
| **Client-Server Architecture** | Separation of frontend (client) and backend (server).                               | Independent development and scalability.  |
| **Cacheable**                  | Responses can be cached to improve performance.                                     | Reduces latency and load.                 |
| **Uniform Interface**          | Uses consistent URL paths, methods, and status codes.                               | Simplifies communication and integration. |
| **Layered System**             | API may have multiple layers (auth, caching, etc.).                                 | Improves scalability and security.        |

---

## 🌍 Real-World Applications of REST APIs

| Industry                 | Application Example                                                                 |
| ------------------------ | ----------------------------------------------------------------------------------- |
| **Social Media**         | Integrating with Facebook, Twitter, Instagram APIs for login, posting, and sharing. |
| **E-Commerce**           | Managing products, orders, payments, and customers via REST APIs.                   |
| **Geolocation Services** | GPS tracking, real-time location updates, nearby place searches.                    |
| **Weather Forecasting**  | Fetching live weather data and forecasts from public APIs.                          |

---

## 🧠 Summary

REST APIs are the **foundation of modern web services**.
They enable smooth communication between different systems using **HTTP**, **standardized URLs**, and **structured JSON data**.

By adhering to REST principles — **statelessness**, **uniform interface**, and **scalability** — APIs become easier to maintain, integrate, and extend across platforms.

---

## 📚 References

* [MDN Web Docs: REST APIs](https://developer.mozilla.org/en-US/docs/Glossary/REST)
* [OpenAPI Specification](https://swagger.io/specification/)
* [RFC 7231 – HTTP/1.1 Semantics and Content](https://datatracker.ietf.org/doc/html/rfc7231)

---

⭐ *If you found this documentation helpful, give it a star or share it with fellow developers!*
