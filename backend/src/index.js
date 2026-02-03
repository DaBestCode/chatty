import express from "express";
import authRouter from "./routes/auth.routes.js";

const app = express();

app.use("/api/auth", authRouter);

app.get("/", (req, res) => {
  res.send("Hello from the backend server!");
});

app.listen(5001, () => {
  console.log("Backend server is running on http://localhost:5001");
});
