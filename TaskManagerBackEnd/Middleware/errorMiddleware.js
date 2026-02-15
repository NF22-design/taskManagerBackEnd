function errorhandler(error, res) {
    console.error(error);
    res.status(500).json({
        message: 'Internal server error'
    });
}

export default errorhandler;