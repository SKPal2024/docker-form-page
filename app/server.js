const express = require("express");
const mongoose = require("mongoose");

const app = express();

const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static("public"));


// MongoDB connection
mongoose.connect("mongodb://mongo:27017/userdb")
    .then(() => {
        console.log("Connected to MongoDB");
    })
    .catch((error) => {
        console.error("MongoDB connection error:", error);
    });


// User schema
const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    dob: {
        type: Date,
        required: true
    },

    email: {
        type: String,
        required: true
    }

});


// User model
const User = mongoose.model("User", userSchema);


// API route
app.post("/api/users", async (req, res) => {

    try {

        const { name, dob, email } = req.body;

        const user = new User({
            name,
            dob,
            email
        });

        await user.save();

        res.status(201).json({
            message: "User saved successfully"
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Failed to save user"
        });

    }

});


// Start server
app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);

});