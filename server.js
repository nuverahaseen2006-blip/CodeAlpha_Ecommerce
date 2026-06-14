const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const User = require("./models/User");
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, {
    family: 4
})

.then(() => {
    console.log("MongoDB Connected Successfully");
})
.catch((err) => {
    console.log(err);
});

app.get("/", (req, res) => {
    res.send("Welcome to CodeAlpha Ecommerce Store");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    app.post("/register", async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();

        res.status(201).json({
            message: "User Registered Successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
    console.log(`Server running on port ${PORT}`);
});