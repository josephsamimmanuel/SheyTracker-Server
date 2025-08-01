const express = require("express");
const userRouter = express.Router();
const User = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

userRouter.post("/register", async (req, res) => {
    const { firstName, lastName, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
    }
    try {
        const hashedPassword = await bcrypt.hash(password, 6);
        const user = await User.create({ firstName, lastName, email, password: hashedPassword });
        if (!user) {
            return res.status(400).json({ message: "User not created" });
        }
        res.status(201).json({ message: "User created successfully", user });
    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
    res.status(201).json({ message: "User created successfully", user });
});

userRouter.post("/login", async (req, res) => {
    const { email, password } = req.body;
    try {
    const user = await User.findOne({ email });
    if (!user) {
            return res.status(400).json({ message: "User not found" });
        }
        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) {
            return res.status(400).json({ message: "Check the credentials" });
        }
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRY });
        res.status(200).json({ message: "User logged in successfully", user, token });
    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
});

module.exports = userRouter;