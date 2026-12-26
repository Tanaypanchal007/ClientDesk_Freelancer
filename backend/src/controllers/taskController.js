const Project = require("../models/projectModel");
const Task = require("../models/taskModel");


const createTask = async (req, res) => {

    try {
        const userId = req.user.id;

        if (!userId) {
            return res.status(401).json({
                message: "Unauthorized User!"
            })
        }

        const { title, description, projectId, status, dueDate } = req.body;

        if (!title || !description || !projectId) {
            return res.status(400).json({
                message: "Title, description and project ID are required!"
            });
        }

        const project = await Project.findOne({
            _id: projectId,
            userId
        });


        if (!project) {
            return res.status(404).json({
                message: "Project not found!"
            });
        }

        const task = await Task.create({
            title,
            description,
            projectId,
            status,
            dueDate,
            userId
        });

        res.status(201).json({
            message: "New Task Created!",
            task
        })

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal server error!"
        });
    }

};

const getAllTasks = async (req, res) => {

    try {
        const userId = req.user.id;

        if (!userId) {
            return res.status(401).json({
                message: "Unauthorized User!"
            })
        }

        const tasks = await Task.find({ userId });

        return res.status(200).json({
            message: "Tasks fetched successfully!",
            tasks
        })


    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error!"
        })
    }


};

const getTask = async (req, res) => {
    try {

        const userId = req.user.id;

        if (!userId) {
            return res.status(401).json({
                message: "Unauthorized User!"
            })
        }

        const { id } = req.params;

        const task = await Task.findOne({
            _id: id,
            userId
        })

        return res.status(200).json({
            message: "Task fetched successfully",
            task
        })

    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error!"
        })
    }
};

const updateTask = async (req, res) => {
    try {
        const userId = req.user.id;

        if (!userId) {
            return res.status(401).json({
                message: "Unauthorized User!"
            });
        }

        const { id } = req.params;

        const { title, description, projectId, status, dueDate } = req.body;

        const updateData = {};

        if (title !== undefined) updateData.title = title;
        if (description !== undefined) updateData.description = description;
        if (projectId !== undefined) updateData.projectId = projectId;
        if (status !== undefined) updateData.status = status;
        if (dueDate !== undefined) updateData.dueDate = dueDate;

        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                message: "Please provide at least one field to update!"
            });
        }

        // Verify project ownership if projectId is being changed
        if (projectId !== undefined) {
            const project = await Project.findOne({
                _id: projectId,
                userId
            });

            if (!project) {
                return res.status(404).json({
                    message: "Project not found!"
                });
            }
        }

        const updatedTask = await Task.findOneAndUpdate(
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

        if (!updatedTask) {
            return res.status(404).json({
                message: "Task not found!"
            });
        }

        return res.status(200).json({
            message: "Task updated successfully!",
            task: updatedTask
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal Server Error!"
        });
    }
};



const deleteTask = async (req, res) => {
    try {
        const userId = req.user.id;

        if (!userId) {
            return res.status(401).json({
                message: "Unauthorized User!"
            });
        }

        const { id } = req.params;

        const getTask = await Task.findOneAndDelete({
            _id: id,
            userId
        });

        if (!getTask) {
            return res.status(404).json({
                message: "Task not found!"
            });
        }

        return res.status(200).json({
            message: "Task deleted successfully!",
            task: getTask
        });

    } catch (error) {
        console.log(error.message);

        return res.status(500).json({
            message: "Internal Server Error!"
        });
    }
};


module.exports = { createTask, getAllTasks, getTask, updateTask, deleteTask }