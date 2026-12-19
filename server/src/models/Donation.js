
const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema(
    {
        donor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        foodName: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            trim: true
        },
        quantity: {
            type: Number,
            required: true,
            min: 1
        },
        foodType: {
            type: String,
            enum: ["veg", "non-veg"],
            required: true
        },
        pickupAddress: {
            type: String,
            required: true
        },
        expiryTime: {
            type: Date,
            required: true
        },
        status: {
            type: String,
            enum: [
                "available",
                "requested",
                "accepted",
                "collected",
                "expired"
            ],
            default: "available"
        },
        requestedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Donation", donationSchema);
