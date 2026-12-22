require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/db/db")


const serverStart = () => {
    try {
        connectDB();
        app.listen(3000, () => {
            console.log("Server is running!")
        })

    } catch (error) {
        console.log(error);
    }
}

serverStart();