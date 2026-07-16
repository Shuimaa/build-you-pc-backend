const express = require("express");

const router = express.Router();

const {
    getProducts,
    addProduct,
    updateProduct,
    deleteProduct,
} = require("../controllers/productController");

const { isAuth } = require("../middleware/isAuth");
const { isAdmin } = require("../middleware/isAdmin");

router.get("/", getProducts);
router.post("/", isAuth, isAdmin, addProduct);
router.put("/:id", isAuth, isAdmin, updateProduct);
router.delete("/:id", isAuth, isAdmin, deleteProduct);


router.post("/", isAuth, isAdmin, addProduct);
router.put("/:id", isAuth, isAdmin, updateProduct);
router.delete("/:id", isAuth, isAdmin, deleteProduct);

module.exports = { router };