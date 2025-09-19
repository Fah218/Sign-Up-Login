const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 8000;

// ✅ Allow all origins for now (during testing)
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/Employee", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

// Import model
const EmployeeModel = require('./models/employee');

// ✅ Root test route
app.get("/", (req, res) => {
  res.send("✅ Backend is running!");
});

// ✅ Register Route
app.post("/register", (req, res) => {
  console.log("📩 Register Request Body:", req.body); // <-- Debug log

  EmployeeModel.create(req.body)
    .then((employee) => res.json(employee))
    .catch((err) => {
      console.error("❌ Register Error:", err);
      res.status(500).json({ error: "Failed to register user" });
    });
});

// ✅ Login Route
app.post("/login", (req, res) => {
  const { email, password } = req.body;
  console.log("📩 Login Request Body:", req.body); // <-- Debug log

  EmployeeModel.findOne({ email, password })
    .then((user) => {
      if (user) {
        res.json({ message: "Success" });
      } else {
        res.json({ message: "Invalid Credentials" });
      }
    })
    .catch((err) => {
      console.error("❌ Login Error:", err);
      res.status(500).json({ error: "Failed to login" });
    });
});

// ✅ Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});