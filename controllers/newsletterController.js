const Newsletter = require("../models/Newsletter");

exports.subscribe = async (req, res, next) => {
  try {
    const existing = await Newsletter.findOne({
      email: req.body.email
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: "Already subscribed"
      });
    }

    const subscriber = await Newsletter.create(req.body);

    res.status(201).json({
      success: true,
      data: subscriber
    });
  } catch (error) {
    next(error);
  }
};

exports.getSubscribers = async (req, res, next) => {
  try {
    const subscribers = await Newsletter.find();

    res.json({
      success: true,
      count: subscribers.length,
      data: subscribers
    });
  } catch (error) {
    next(error);
  }
};