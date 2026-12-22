const User = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const registerUser = async (req, res) => {
    try {

        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required!"
            })
        };

        const emailExists = await User.findOne({ email });

        if (emailExists) {
            return res.status(409).json({
                message: "Email already exists"
            })
        };

        const hashPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name, email, password: hashPassword
        })

        res.status(201).json({
            message: "User Register Successfully!",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            message: "Internal Server Error!"
        })
    }
}

const loginUser = async (req, res) => {
    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password required!"
            })
        };

        const isEmailExists = await User.findOne({ email });

        if (!isEmailExists) {
            return res.status(404).json({
                message: "Email Not Found!"
            })
        };

        const isPasswordCorrect = await bcrypt.compare(password, isEmailExists.password);

        if (!isPasswordCorrect) {
            return res.status(401).json({
                message: "Invalid email or password!"
            });
        };

        const token = jwt.sign(
            { id: isEmailExists._id },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
        );

        return res.status(200).json({
            message: "Login successful!",
            token: token,
            user: {
                id: isEmailExists._id,
                name: isEmailExists.name,
                email: isEmailExists.email
            }
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error!",
            error: error.message // remove at the end...
        });
    }
}

module.exports = { registerUser, loginUser }