const mongoose = require('mongoose');
const config = require('./config/config');
const http = require('http');
const app = require('./server');
const logger = require('./config/logger');

mongoose.set('strictQuery', false); 
mongoose
  .connect(config.dbConnection)
  .then(() => {
    logger.info('connected to mongodb');
  })
  .catch((err) => {
    logger.error(err);
  });


const httpServer = http.createServer(app);
const server = httpServer.listen(process.env.PORT, () => {
  logger.info(`server listening on port ${process.env.PORT}`);
});

const exitHandler = () => {
  if (server) {
    server.close(() => {
      logger.error("server closed");
      process.exit(1);
    }) 
  }
  else {
    process.exit(1);
  }
} 

const unexpectedErrorHandler = (error) => {
  logger.error(error);
  exitHandler();
}

process.on("onuncaughtException", unexpectedErrorHandler)
process.on("unhandledRejection", unexpectedErrorHandler)
process.on("SIGTERM", () => {
  logger.info("SIGTERM received");

  if (server) {
    server.close();
  }
});