const express = require("express");
const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

const router = express.Router();

const {
  createItem,
  getItems,
  approveItem,
  getApprovedItems,
  getRejectedItems,
  rejectItem,
  getPendingItems,
  completeItem
} = require("../controllers/itemController");

router.post(
  "/create",
  protect,
  upload.single("image"),
  createItem
);

router.get("/", getItems);
router.get("/pending", getPendingItems);
router.get("/approved", getApprovedItems);
router.get("/rejected", getRejectedItems);
router.put("/approve/:id", approveItem);
router.put("/reject/:id", rejectItem);
router.put("/complete/:id", completeItem);

module.exports = router;