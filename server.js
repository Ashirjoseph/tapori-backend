require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const mongoSanitize = require("express-mongo-sanitize");

const connectDB = require("./config/db");

const reservationRoutes = require("./routes/reservationRoutes");
const contactRoutes = require("./routes/contactRoutes");
const newsletterRoutes = require("./routes/newsletterRoutes");
const adminRoutes = require("./routes/adminRoutes");

const {
  errorHandler
} = require("./middleware/errorMiddleware");

const {
  notFound
} = require("./middleware/notFoundMiddleware");

connectDB();

const app = express();

app.use(helmet());

app.use(
  cors({
    origin: "*",
    credentials: true
  })
);

app.use(express.json());

app.use(mongoSanitize());

app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Tapori API Running"
  });
});

app.use(
  "/api/reservations",
  reservationRoutes
);

app.use(
  "/api/contact",
  contactRoutes
);

app.use(
  "/api/newsletter",
  newsletterRoutes
);

app.use(
  "/api/admin",
  adminRoutes
);

app.use(notFound);

app.use(errorHandler);

const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});