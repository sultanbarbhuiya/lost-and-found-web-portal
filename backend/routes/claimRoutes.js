const express = require("express");

const router = express.Router();

const {
  createClaim,
  getClaims,
  approveClaim
} = require("../controllers/claimController");

router.post("/create", createClaim);

router.get("/", getClaims);
router.put("/approve/:id", approveClaim);

module.exports = router;