const express = require("express");
const router = express.Router();

const {
  createOrder,
  getUserOrders,
  getAllOrders
} = require("../controllers/orderController");

// PLACE ORDER (CHECKOUT)
router.post("/", createOrder);

// USER ORDERS
router.get("/user/:userId", getUserOrders);

// ALL ORDERS (ADMIN)
router.get("/", getAllOrders);

module.exports = router;
const { updateOrderStatus } = require("../controllers/orderController");

router.put("/:id", updateOrderStatus);