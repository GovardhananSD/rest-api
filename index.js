// Import express
const express = require("express");

// Create express app
const app = express();

// Middleware to read JSON data
app.use(express.json());

// Port number
const PORT = 3000;

// Sample data
let users = [
  { id: 1, name: "Gova" },
  { id: 2, name: "Alex" }
];

// GET API
app.get("/users", (req, res) => {
  res.json(users);
});

// POST API
app.post("/users", (req, res) => {
  const newUser = req.body;
  users.push(newUser);
  res.send("User added successfully");
});

// PUT API
app.put("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);

  users = users.map(user =>
    user.id === id ? req.body : user
  );

  res.send("User updated successfully");
});

// DELETE API
app.delete("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);

  users = users.filter(user => user.id !== id);

  res.send("User deleted successfully");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
