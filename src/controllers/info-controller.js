const { StatusCodes } = require('http-status-codes');

const getInfo = (req, res) => {
    return res.status(StatusCodes.OK).json({
        success: true,
        message: 'Info Data Fetched Successfully',
        error: {},
        data: {
            message: 'Info message'
        }
    })
}


module.exports = {
    getInfo
}