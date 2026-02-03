import express from "express";

const authRouter = express.Router();

authRouter.post("/signup", (req, res) => {
  res.send("Signup route");
});

authRouter.post("/login", (req, res) => {
  res.send("Login route");
});

authRouter.post("/logout", (req, res) => {
  res.send("Logout route");
});

export default authRouter;
