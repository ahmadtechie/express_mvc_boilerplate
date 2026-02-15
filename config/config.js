require("dotenv").config();

const { envValidation } = require("./../validations");
const logger = require("./logger");

const { error, value: envVars } = envValidation.validate(process.env);

if (error) {
  logger.error(`Config validation error: ${error.message}`);
}

module.exports = {
  dbConnection: envVars.DB_CONNECTION,
  port: envVars.PORT,
  env: envVars.NODE_ENV || "development",
};
