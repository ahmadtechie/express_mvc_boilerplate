const joi = require('joi');


const configSchema = joi.object({
    DB_CONNECTION: joi.string().uri().required(),
    PORT: joi.number().integer().min(1).max(65535).required(),
}).unknown();

module.exports = configSchema;