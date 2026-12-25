
const Client = require("../models/clientModel");

const createClient = async (req, res) => {
    try {
        const userId = req.user.id;

        const { name, email, phone, company, address, notes } = req.body;

        if (!userId) {
            return res.status(401).json({
                message: "Unauthorized user!"
            });
        }

        if (!name || !email || !phone || !company) {
            return res.status(400).json({
                message: "Name, email, phone and company are required!"
            });
        }

        const client = await Client.create({
            name,
            email,
            phone,
            company,
            address,
            notes,
            userId
        });

        return res.status(201).json({
            message: "New client created successfully!",
            client
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal Server Error!"
        });
    }
};


const getAllClients = async (req, res) => {
    try {
        const userId = req.user.id;

        if (!userId) {
            return res.status(401).json({
                message: "Unauthorized user!"
            });
        }

        const clients = await Client.find({ userId });

        return res.status(200).json({
            message: "Clients fetched successfully!",
            clients
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal Server Error!"
        });
    }
};

const getSingleClient = async (req, res) => {

    try {
        const userId = req.user.id;

        if (!userId) {
            return res.status(401).json({
                message: "Unauthorized user!"
            });
        }

        const { id } = req.params;

        const client = await Client.findOne({
            _id: id,
            userId
        })

        res.status(200).json({
            message: "Successfully get the user",
            client
        })
    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal Server Error!"
        });
    }

}


const updateClient = async (req, res) => {
    try {
        const userId = req.user.id;

        if (!userId) {
            return res.status(401).json({
                message: "Unauthorized user!"
            });
        }

        const { id } = req.params;

        const { name, email, phone, company, address, notes } = req.body;

        // Store only the fields provided by the user
        const updateData = {};

        if (name !== undefined) updateData.name = name;
        if (email !== undefined) updateData.email = email;
        if (phone !== undefined) updateData.phone = phone;
        if (company !== undefined) updateData.company = company;
        if (address !== undefined) updateData.address = address;
        if (notes !== undefined) updateData.notes = notes;

        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                message: "Please provide at least one field to update!"
            });
        }

        const updatedClient = await Client.findOneAndUpdate(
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

        if (!updatedClient) {
            return res.status(404).json({
                message: "Client not found!"
            });
        }

        return res.status(200).json({
            message: "Client updated successfully!",
            client: updatedClient
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal Server Error!"
        });
    }
};


const deleteClient = async (req, res) => {
    try {
        const userId = req.user.id;

        if (!userId) {
            return res.status(401).json({
                message: "Unauthorized user!"
            });
        }

        const { id } = req.params;

        const client = await Client.findOneAndDelete({
            _id: id,
            userId
        });

        if (!client) {
            return res.status(404).json({
                message: "Client not found!"
            });
        }

        return res.status(200).json({
            message: "Client deleted successfully!",
            client
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal Server Error!"
        });
    }
};



module.exports = { createClient, getAllClients, getSingleClient, updateClient, deleteClient };
