const Reservation = require("../models/Reservation");

exports.createReservation = async (req, res, next) => {
  try {

    console.log("🔥🔥 CREATE RESERVATION HIT");
    console.log("BODY RECEIVED:", req.body);

    const reservation = await Reservation.create(req.body);

    console.log("💾 SAVED IN DB:", reservation);

    return res.status(201).json({
      success: true,
      data: reservation
    });

  } catch (error) {
    console.error("❌ ERROR:", error);
    next(error);
  }
};

exports.getReservations = async (req, res, next) => {
  try {
    const reservations = await Reservation.find().sort({
      createdAt: -1
    });

    res.status(200).json({
      success: true,
      count: reservations.length,
      data: reservations
    });
  } catch (error) {
    next(error);
  }
};

exports.deleteReservation = async (req, res, next) => {
  try {
    const reservation = await Reservation.findByIdAndDelete(
      req.params.id
    );

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: "Reservation not found"
      });
    }

    res.json({
      success: true,
      message: "Reservation deleted"
    });
  } catch (error) {
    next(error);
  }
};

exports.updateStatus = async (req, res, next) => {
  try {
    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      {
        status: req.body.status
      },
      { new: true }
    );

    res.json({
      success: true,
      data: reservation
    });
  } catch (error) {
    next(error);
  }
};