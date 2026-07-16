const jwt = require("jsonwebtoken");
const { promisify } = require("util");

async function isAuth(req, res, next) {

    const token = req.headers.token;

    if (!token) {
        return res.status(400).json({
            msg: "You are not authorized, please login first"
        });
    }

    try {

        const decode = await promisify(jwt.verify)(
            token,
            process.env.SECRET
        );
req.user = decode;

next();

        console.log(decode);


    } catch (err) {

        return res.status(401).json({
            msg: "Invalid token",
            error: err
        });

    }

}

module.exports = { isAuth };