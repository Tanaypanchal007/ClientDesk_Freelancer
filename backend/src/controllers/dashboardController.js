
const Client = require("../models/clientModel");
const Project = require("../models/projectModel");
const Task = require("../models/taskModel");

const getDashboard = async (req, res) => {
    try {
        const userId = req.user.id;

        if (!userId) {
            return res.status(401).json({
                message: "Unauthorized User!"
            });
        }

        // Total counts
        const totalClient = await Client.countDocuments({ userId });
        const totalProject = await Project.countDocuments({ userId });
        const totalTask = await Task.countDocuments({ userId });

        // Project status counts
        const pendingProjects = await Project.countDocuments({
            userId,
            status: "Pending"
        });

        const inProgressProjects = await Project.countDocuments({
            userId,
            status: "In Progress"
        });

        const completedProjects = await Project.countDocuments({
            userId,
            status: "Completed"
        });

        // Task status counts
        const pendingTasks = await Task.countDocuments({
            userId,
            status: "Pending"
        });

        const inProgressTasks = await Task.countDocuments({
            userId,
            status: "In Progress"
        });

        const completedTasks = await Task.countDocuments({
            userId,
            status: "Completed"
        });

        return res.status(200).json({
            message: "Dashboard data fetched successfully!",
            dashboard: {
                totalClients: totalClient,
                totalProjects: totalProject,
                totalTasks: totalTask,

                projects: {
                    pending: pendingProjects,
                    inProgress: inProgressProjects,
                    completed: completedProjects
                },

                tasks: {
                    pending: pendingTasks,
                    inProgress: inProgressTasks,
                    completed: completedTasks
                }
            }
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal Server Error!"
        });
    }
};

module.exports = getDashboard;
