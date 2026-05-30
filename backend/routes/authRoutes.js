const router = require("express").Router();
const authController = require("../controllers/authController");
const { verifyToken, verifyAdmin } = require("../middleware/auth");

router.post("/register", authController.register);
router.post("/login", authController.login);

router.get("/users", verifyToken, verifyAdmin, authController.getUsers);
router.delete("/users/:id", verifyToken, verifyAdmin, authController.deleteUser);

module.exports = router;