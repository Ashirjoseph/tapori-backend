const express = require("express");

const { body } = require("express-validator");

const router = express.Router();

const {
  subscribe
} = require("../controllers/newsletterController");

const {
  validate
} = require("../middleware/validateMiddleware");

router.post(
  "/",
  [body("email").isEmail()],
  validate,
  subscribe
);

module.exports = router;