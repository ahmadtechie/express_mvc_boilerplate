const {format, createLogger, transports} = require('winston');
const config = require('./config');
const { combine, timestamp, printf, colorize, uncolorize } = format;

const winstonFormat =  printf(obj => {
    console.log(obj);
    const {level, message, timestamp, stack} = obj;
    return `${timestamp}: ${level}: ${stack || message}`;
})

const logger = createLogger({
    level: config.env === "development" ? "debug" :'info',
    format: combine(
        timestamp(),
        winstonFormat, config.env === 'development' ? colorize() : uncolorize()
    ),
    transports: [
        new transports.Console(),   
    ]
});

module.exports = logger;