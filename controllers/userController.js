const { UserModel } = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
function register(req, res) {
    console.log("BODY =", req.body);

    const newUser = req.body;

    UserModel.create(newUser)
        .then((data) => {
            res.status(201).json({
                msg: "User registered successfully",
                data: data
            });
        })
        .catch((err) => {
            res.status(500).json({
                msg: "Error registering user",
                error: err
            });
        });
}

function login(req, res) {

    console.log("Login Request");

    const email = req.body.email;
    const password = req.body.password;

    console.log(email, password);

    UserModel.findOne({ email })
        .then((userInDB) => {

            console.log("User =", userInDB);

            if (!userInDB) {
                return res.status(401).json({
                    msg: "Invalid email or password"
                });
            }

            bcrypt.compare(password, userInDB.password)
                .then((isValid) => {

                    console.log("isValid =", isValid);

                    if (!isValid) {
                        return res.status(401).json({
                            msg: "Invalid email or password"
                        });
                    }

                    const token = jwt.sign(
                        {
                            id: userInDB._id,
                            email: userInDB.email,
                            role: userInDB.role
                    
                        },
                        process.env.SECRET
                    );

                    console.log("Token Created");

                    return res.status(200).json({
                        msg: "Login successfully",
                        token
                    });

                });
        })
        .catch((err) => {
            console.log(err);
            res.status(500).json(err);
        });

}
function getUsers(req, res) {
    UserModel.find()
        .then((data) => {
            res.status(200).json({
                msg: "Users fetched successfully",
                data
            });
        })
        .catch((err) => {
            res.status(500).json(err);
        });
}

module.exports = {
    register,
    login,
    getUsers
};