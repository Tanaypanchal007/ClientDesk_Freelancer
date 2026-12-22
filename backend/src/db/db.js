const mongoose = require("mongoose");
const dns = require("dns");
dns.setServers(["1.1.1.1", "8.8.8.8"]);


async function connectDB() {
    try {
        await mongoose.connect("mongodb+srv://wwwtanaypanchal7_db_user:39U2BoqkXhdMxm2L@cluster0.5ywrvex.mongodb.net/ClientDesk");

        console.log("DB is connected!");

    } catch (error) {
        console.log('Connection Error: ', error);
    }
}

module.exports = connectDB;