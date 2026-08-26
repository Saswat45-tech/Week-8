const dns = require("dns");
dns.setServers(["1.1.1.1","8.8.8.8"]);
const mongoose = require("mongoose");

const connectDB = async () => {
    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI is not configured");
    }

    await mongoose.connect(process.env.MONGO_URI, {
        serverSelectionTimeoutMS: 5000
    });
    console.log("MongoDB connected successfully");
};

module.exports = connectDB;