const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/database");
const usersRoute = require("./routes/usersRoute");

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json());

app.use("/api/users", usersRoute);

connectDB().then(() => {
    app.listen(process.env.PORT, () => {
        console.log(`Server is running on port ${process.env.PORT}`);
    });
}).catch((error) => {
    console.error("Error connecting to MongoDB:", error);
});


