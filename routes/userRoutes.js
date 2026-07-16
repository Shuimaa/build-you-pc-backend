const express = require("express");

const router = express.Router();

const { register, login, getUsers } = require("../controllers/userController");
const { isAuth } = require("../middleware/isAuth");

router.post("/register", register);
router.post("/login", login);
router.get("/", isAuth, getUsers);

module.exports = { router };