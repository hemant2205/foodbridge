
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const donationRoutes = require("./routes/donationRoutes");

dotenv.config();

const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL
}));

app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

app.get("/", (req, res) => {
    res.send("FoodBridge API is running!");
});

app.use("/api/auth", authRoutes);
app.use("/api/donations", donationRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`FoodBridge server running on port ${PORT}`);
    });
};

startServer();
