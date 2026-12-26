const express = require("express");

const authRouter = require("../src/routes/auth.Routes");
const userRouter = require("./routes/user.Routes");
const clientRouter = require("./routes/client.Routes");
const projectRouter = require("./routes/project.Routes");
const taskRouter = require("./routes/task.Routes");

const dashboardRoutes = require("./routes/dashboard.Routes");


const app = express();
app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api", clientRouter);
app.use("/api", projectRouter)
app.use("/api", taskRouter);

app.use("/api/dashboard", dashboardRoutes);

module.exports = app;