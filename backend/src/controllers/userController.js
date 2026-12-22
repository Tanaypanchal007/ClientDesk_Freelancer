
const User = require("../models/userModel");

// GET USER PROFILE
const getProfile = async (req, res) => {
    try {
        const userId = req.user.id;

        const user = await User.findById(userId).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User Not Found!"
            });
        }

        return res.status(200).json({
            message: "Profile fetched successfully!",
            user
        });

    } catch (error) {
        console.log(error.message);

        return res.status(500).json({
            message: "Internal Server Error!"
        });
    }
};


// UPDATE USER PROFILE
const updateProfile = async (req, res) => {
    try {
        const userId = req.user.id;

        const { name, email } = req.body;

        const updateData = {};

        // Update name only if provided
        if (name !== undefined) {
            if (typeof name !== "string" || !name.trim()) {
                return res.status(400).json({
                    message: "Name cannot be empty!"
                });
            }

            updateData.name = name.trim();
        }

        // Update email only if provided
        if (email !== undefined) {
            if (typeof email !== "string" || !email.trim()) {
                return res.status(400).json({
                    message: "Email cannot be empty!"
                });
            }

            updateData.email = email.trim().toLowerCase();
        }

        // Check if any allowed field was provided
        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                message: "Please provide name or email to update!"
            });
        }

        // Update user in MongoDB
        const updatedUser = await User.findByIdAndUpdate(
            userId,
            { $set: updateData },
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!updatedUser) {
            return res.status(404).json({
                message: "User not found!"
            });
        }

        return res.status(200).json({
            message: "Profile updated successfully!",
            user: {
                id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email
            }
        });

    } catch (error) {
        console.log(error.message);

        // Handle duplicate email
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email already exists!"
            });
        }

        return res.status(500).json({
            message: "Internal Server Error!"
        });
    }
};



const deleteProfile = async (req, res) => {
    try {
        const userId = req.user.id;

        const user = await User.findByIdAndDelete(userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found!"
            });
        }

        return res.status(200).json({
            message: "User deleted successfully!"
        });

    } catch (error) {
        console.log(error.message);

        return res.status(500).json({
            message: "Internal Server Error!"
        });
    }
};


module.exports = {
    getProfile,
    updateProfile,
    deleteProfile
};
