
const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
    projectName: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    clientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Client",
        required: true
    },

    budget: {
        type: Number,
        required: true,
        min: 0
    },

    startDate: {
        type: Date,
        required: true
    },

    deadline: {
        type: Date
    },

    status: {
        type: String,
        enum: ["Pending", "In Progress", "Completed", "On Hold"],
        default: "Pending"
    },

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    }

}, { timestamps: true });

const Project = mongoose.model("Project", projectSchema);

module.exports = Project;
