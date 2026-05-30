const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next) {
    const token = req.headers.token; // jwt

    const decoded = jwt.verify(token, "attlasiationsupersecret123123password"); //its verfy that this token created by this secret key
    const userId = decoded.userId;
    if (userId) {
        req.userId = userId;  // we use this then next route will know that id;7 already authenticated
        next();
    } else {
        res.status(403).json({
            message: "Token was incorrect"
        })
    }
}

module.exports = {
    authMiddleware: authMiddleware
}