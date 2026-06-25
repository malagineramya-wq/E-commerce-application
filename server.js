require("dotenv").config();

const express = require("express");

const connectDB = require("./config/db");
// Connect DB
connectDB();


const app = express();

const cors = require("cors");

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");

// Use routes (VERY IMPORTANT)
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("E-Commerce API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Running on Port ${PORT}`);
  console.log("MONGO_URI =", process.env.MONGO_URI);
});
