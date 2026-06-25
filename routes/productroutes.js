const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
} = require("../controllers/productController");

/*
GET ALL PRODUCTS
*/
router.get("/", getProducts);

/*
GET PRODUCT BY ID
*/
router.get("/:id", getProductById);

/*
CREATE PRODUCT (ADMIN ONLY)
*/
router.post("/", auth, admin, createProduct);

/*
UPDATE PRODUCT (ADMIN ONLY)
*/
router.put("/:id", auth, admin, updateProduct);

/*
DELETE PRODUCT (ADMIN ONLY)
*/
router.delete("/:id", auth, admin, deleteProduct);

module.exports = router; 