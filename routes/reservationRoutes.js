const express = require("express");
const { body } = require("express-validator");

const router = express.Router();

const {
  createReservation
} = require("../controllers/reservationController");

const {
  validate
} = require("../middleware/validateMiddleware");

router.post(
  "/",
  [
    body("name").notEmpty(),
    body("phone").notEmpty(),
    body("email").isEmail(),
    body("guests").isInt({ min: 1 }),
    body("date").notEmpty(),
    body("time").notEmpty()
  ],
  validate,
  createReservation
);

module.exports = router;