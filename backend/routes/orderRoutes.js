const router = require("express").Router();
const orderController = require("../controllers/orderController");
const { verifyToken } = require("../middleware/auth");

router.post("/", orderController.createOrder);
router.get("/:userId", verifyToken, orderController.getOrders);

module.exports = router;