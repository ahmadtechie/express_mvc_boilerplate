const express = require("express");
const app = express();
const morgan = require("./config/morgan");

const { status } = require("http-status");
const { errorHandler, errorConverter } = require("./middlewares/error");

const blogRouter = require("./routes/blog.route");
const ApiError = require("./utils/ApiError");

app.use(morgan.successHandler);
app.use(morgan.errorHandler);
app.use(express.json());
app.use(blogRouter);
app.use((req, res, next) => {
  next(new ApiError(status.NOT_FOUND, "Not found"));
});
app.use(errorConverter);
app.use(errorHandler);

module.exports = app;
