const express = require("express");

const authRouter = require("../src/routes/auth.Routes");
const userRouter = require("./routes/user.Routes");
const clientRouter = require("./routes/client.Routes");
const projectRouter = require("./routes/project.Routes");


const app = express();
app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api", clientRouter)
app.use("/api", projectRouter)

module.exports = app;