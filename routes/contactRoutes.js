const express = require("express");

const { body } = require("express-validator");

const router = express.Router();

const {
  createContact
} = require("../controllers/contactController");

const {
  validate
} = require("../middleware/validateMiddleware");

router.post(
  "/",
  [
    body("name").notEmpty(),
    body("email").isEmail(),
    body("message").notEmpty()
  ],
  validate,
  createContact
);

module.exports = router;