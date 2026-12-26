const Project = require("../models/projectModel");
const Client = require("../models/clientModel");

const createProject = async (req, res) => {
    try {
        const userId = req.user.id;

        if (!userId) {
            return res.status(401).json({
                message: "User Not Found!"
            })
        }

        const {
            projectName,
            description,
            clientId,
            budget,
            startDate,
            deadline,
            status
        } = req.body;

        if (!projectName || !description || !clientId || budget === undefined || !startDate) {
            return res.status(400).json({
                message: "Project name, description, client, budget and start date are required!"
            });
        }

        const client = await Client.findOne({
            _id: clientId,
            userId: userId
        })

        if (!client) {
            return res.status(404).json({
                message: "Client not found!"
            });
        }

        const project = await Project.create({
            projectName,
            description,
            clientId,
            budget,
            startDate,
            deadline,
            status,
            userId
        });

        return res.status(201).json({
            message: "Project created successfully!",
            project
        });
    } catch (error) {

        res.status(500).json({
            message: "Internal server error!"
        })

    }


};

const getAllProjects = async (req, res) => {

    try {
        const userId = req.user.id;

        if (!userId) {
            res.status(401).json({
                message: "Unauthorized user!"
            })
        }

        const projects = await Project.find({ userId });

        res.status(200).json({

            message: "Projects fetched successfully!",
            projects

        })
    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error!"
        })
    }



}

const getProject = async (req, res) => {
    try {
        const userId = req.user.id;

        if (!userId) {
            return res.status(401).json({
                message: "Unauthorized user!"
            })
        }

        const { id } = req.params;

        const project = await Project.findOne({
            _id: id,
            userId
        });

        if (!project) {
            return res.status(404).json({
                message: "Project not found!"
            });
        }

        res.status(200).json({
            message: "Successfully got the project!",
            project
        })

    } catch (error) {
        res.status(500).json({
            message: "Internal server error!"
        })
    }
}

const deleteProject = async (req, res) => {
    try {
        const userId = req.user.id;

        if (!userId) {
            return res.status(401).json({
                message: "Unauthorized user!"
            });
        }

        const { id } = req.params;

        const project = await Project.findOneAndDelete({
            _id: id,
            userId
        });

        if (!project) {
            return res.status(404).json({
                message: "Project not found!"
            });
        }

        return res.status(200).json({
            message: "Project deleted successfully!",
            project
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal server error!"
        });
    }
};


const updateProject = async (req, res) => {
    try {
        const userId = req.user.id;

        if (!userId) {
            return res.status(401).json({
                message: "Unauthorized user!"
            });
        }

        const { id } = req.params;

        const {
            projectName,
            description,
            clientId,
            budget,
            startDate,
            deadline,
            status
        } = req.body;

        // Prepare update data
        const updateData = {};

        if (projectName !== undefined) updateData.projectName = projectName;
        if (description !== undefined) updateData.description = description;
        if (clientId !== undefined) updateData.clientId = clientId;
        if (budget !== undefined) updateData.budget = budget;
        if (startDate !== undefined) updateData.startDate = startDate;
        if (deadline !== undefined) updateData.deadline = deadline;
        if (status !== undefined) updateData.status = status;

        // Check whether any field was provided
        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                message: "Please provide at least one field to update!"
            });
        }

        // Validate new client ownership if clientId is updated
        if (clientId !== undefined) {
            const client = await Client.findOne({
                _id: clientId,
                userId
            });

            if (!client) {
                return res.status(404).json({
                    message: "Client not found!"
                });
            }
        }

        // Update project
        const updatedProject = await Project.findOneAndUpdate(
            {
                _id: id,
                userId
            },
            updateData,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedProject) {
            return res.status(404).json({
                message: "Project not found!"
            });
        }

        return res.status(200).json({
            message: "Project updated successfully!",
            project: updatedProject
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal server error!"
        });
    }
};

module.exports = {
    createProject,
    getAllProjects,
    getProject,
    deleteProject,
    updateProject
};