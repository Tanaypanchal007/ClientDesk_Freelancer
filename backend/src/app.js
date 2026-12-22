const express = require("express");

const authRouter = require("../src/routes/auth.Routes");
const userRouter = require("./routes/user.Routes");

const app = express();
app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/user", userRouter)

module.exports = app;