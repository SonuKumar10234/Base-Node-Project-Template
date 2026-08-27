const { createLogger, format, transports } = require('winston');
const { combine, timestamp, label, printf } = format;

const customFormat = printf(({level, message, timestamp }) => {
     return `${timestamp}: ${level}: ${message}`;
});

const logger = createLogger({
    format: combine(
        timestamp({format: 'YYYY-MM-DD HH:mm:ss'}),
        customFormat
    ),
    transports: [  
        // you mention all of the streams where you want to put yours logs in the transports array
        new transports.Console() ,
        new transports.File({ filename: 'combines.log' })
    ], 
});

module.exports = logger;