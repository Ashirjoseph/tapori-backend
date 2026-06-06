const express = require("express");

const router = express.Router();

const {
  getReservations,
  deleteReservation,
  updateStatus
} = require("../controllers/reservationController");

const {
  getContacts
} = require("../controllers/contactController");

const {
  getSubscribers
} = require("../controllers/newsletterController");

router.get(
  "/reservations",
  getReservations
);

router.delete(
  "/reservations/:id",
  deleteReservation
);

router.put(
  "/reservations/:id/status",
  updateStatus
);

router.get(
  "/contacts",
  getContacts
);

router.get(
  "/subscribers",
  getSubscribers
);

module.exports = router;