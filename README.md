# Node.js & MongoDB – Lab Practical Programs

This repository contains **separate beginner‑friendly lab programs** using **Node.js, Express.js, and MongoDB Atlas**. Each program is explained step‑by‑step for easy understanding and viva preparation.

---

## 📌 Program 1: Create REST API using Node.js and Express

### 🎯 Aim

To create a simple REST API using Node.js and Express.js.

---

### 🛠 Requirements

* Node.js installed
* VS Code

---

### 📂 Steps

#### Step 1: Create Project Folder

```bash
mkdir rest-api
cd rest-api
```

#### Step 2: Initialize Node Project

```bash
npm init -y
```

#### Step 3: Install Express Dependency

```bash
npm install express
```

#### Step 4: Create `index.js`

Create a file named `index.js` and add the following code:

```js
const express = require("express");
const app = express();

app.use(express.json());

let users = [
  { id: 1, name: "Gova" },
  { id: 2, name: "Alex" }
];

app.get("/users", (req, res) => {
  res.json(users);
});

app.post("/users", (req, res) => {
  users.push(req.body);
  res.send("User added successfully");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
```

#### Step 5: Run the Server

```bash
node index.js
```

#### Step 6: Test in Browser

```
http://localhost:5000/users
```

---

### 📌 Output

* Displays list of users
* Allows adding new user using POST request

---

### 🧠 Viva Points

* Express is a Node.js framework
* REST API uses HTTP methods
* JSON is used for data transfer

---

## 📌 Program 2: Connect MongoDB Atlas using Mongoose

### 🎯 Aim

To connect Node.js application with MongoDB Atlas using Mongoose.

---

### 🛠 Requirements

* MongoDB Atlas account
* Node.js
* Internet connection

---

### 📂 Steps

#### Step 1: Create MongoDB Atlas Cluster

* Login to MongoDB Atlas
* Create **Free M0 Cluster**

#### Step 2: Create Database User

* Username: `admin`
* Password: user-defined

#### Step 3: Allow Network Access

* Go to **Security → Network Access**
* Allow access from anywhere (0.0.0.0/0)

#### Step 4: Get Connection String

* Click **Connect → Connect your application**
* Copy connection string and replace password

Example:

```txt
mongodb+srv://admin:password@cluster0.xxxxx.mongodb.net/test
```

#### Step 5: Install Dependencies

```bash
npm install mongoose
```

#### Step 6: Create `db.js`

```js
const mongoose = require("mongoose");

mongoose.connect("YOUR_CONNECTION_STRING")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));
```

#### Step 7: Import DB File

In `index.js`:

```js
require("./db");
```

---

### 📌 Output

* MongoDB connected message in terminal

---

### 🧠 Viva Points

* MongoDB Atlas is a cloud database
* Mongoose is an ODM library
* Schema defines structure of data

---

## ✅ Conclusion

These programs demonstrate the basics of backend development using Node.js, Express, and MongoDB Atlas. They are suitable for beginners and lab practical exams.

---

## 👨‍💻 Author

Govardhanan (Gova)
