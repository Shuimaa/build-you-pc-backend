require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors({
  origin: "http://localhost:4200"
}));

const { logger } = require("./middleware/logger");
const { router } = require("./routes/productRoutes");
const { router: userRouter } = require("./routes/userRoutes");

app.use(express.json());

app.use(logger);

app.use("/products", router);
app.use("/users", userRouter);

mongoose.connect(process.env.DATA_BASE_URL)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.log(err);
  });

app.listen(process.env.PORT, () => {
  console.log("Server is running");
});