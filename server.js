const express = require("express");
const dotenv = require("dotenv");
const morgan = require("morgan");

dotenv.config({ path: "config.env" });
const ApiError = require("./utils/apiError");
const globalError = require("./middlewares/errorMiddleware");
const dbConnection = require("./config/database");
//Routes

const categoryRoute = require("./routes/categoryRoute");
const subCategoryRoute = require("./routes/subCategoryRoute");
const brandRoute = require("./routes/brandRoute");
const productRoute = require("./routes/productRoute");

//conect to db
dbConnection();
//express app
const app = express();
//middleware
app.use(express.json());

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
  console.log(`mode: ${process.env.NODE_ENV}`);
}
//Mout Route
app.use("/api/v1/categories", categoryRoute);
app.use("/api/v1/subcategories", subCategoryRoute);
app.use("/api/v1/brands", brandRoute);
app.use("/api/v1/products", productRoute);

//Create error and send it to error handling middleware
app.use("*", (req, res, next) => {
  /* const err = new Error(`Can't find this router: ${req.originalUrl}`);
  next(err.message); */
  next(new ApiError(`Can't find this router: ${req.originalUrl}`, 400));
});
//global error handling middleware
app.use(globalError);
//
const PORT = process.env.PORT || 8000;
const server = app.listen(PORT, () => {
  console.log(`App running on the PORT ${PORT}`);
  console.log(process.env.NODE_ENV);
});
//handling rejection outside Express
process.on("unhandledRejection", (err) => {
  console.log(`unhandledRejection Errors: ${err.name}|${err.message}`);
  server.close(() => {
    console.log(`shutting down....`);
    process.exit(1);
  });
});
