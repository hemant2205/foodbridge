
const Donation = require("../models/Donation");

// Create food donation
const createDonation = async (req, res) => {
    try {
        const {
            foodName,
            description,
            quantity,
            foodType,
            pickupAddress,
            expiryTime
        } = req.body;

        if (
            typeof foodName !== "string" ||
            !foodName.trim() ||
            !Number.isInteger(quantity) ||
            quantity < 1 ||
            !["veg", "non-veg"].includes(foodType) ||
            typeof pickupAddress !== "string" ||
            !pickupAddress.trim() ||
            !expiryTime
        ) {
            return res.status(400).json({
                message: "Invalid or missing required fields"
            });
        }

        const expiry = new Date(expiryTime);

        if (isNaN(expiry.getTime()) || expiry <= new Date()) {
            return res.status(400).json({
                message: "Expiry time must be in the future"
            });
        }

        const donation = await Donation.create({
            donor: req.user._id,
            foodName,
            description,
            quantity,
            foodType,
            pickupAddress,
            expiryTime: expiry
        });

        res.status(201).json({
            message: "Food donation created successfully",
            donation
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to create donation"
        });
    }
};

// Get available food donations
const getAvailableDonations = async (req, res) => {
    try {
        const donations = await Donation.find({
            status: "available",
            expiryTime: { $gt: new Date() }
        })
        .populate("donor", "name location")
        .sort({ expiryTime: 1 });

        res.status(200).json(donations);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch donations"
        });
    }
};

// Get donor's own donations
const getMyDonations = async (req, res) => {
    try {
        const donations = await Donation.find({
            donor: req.user._id
        })
        .populate("requestedBy", "name location")
        .sort({ createdAt: -1 });

        res.status(200).json(donations);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch your donations"
        });
    }
};

// NGO requests food
const requestDonation = async (req, res) => {
    try {
        const donation = await Donation.findOneAndUpdate(
            {
                _id: req.params.id,
                status: "available",
                expiryTime: { $gt: new Date() }
            },
            {
                status: "requested",
                requestedBy: req.user._id
            },
            { new: true }
        );

        if (!donation) {
            return res.status(409).json({
                message: "Donation is no longer available"
            });
        }

        res.status(200).json({
            message: "Food request submitted successfully",
            donation
        });

    } catch (error) {
        res.status(error.name === "CastError" ? 400 : 500).json({
            message: "Failed to request donation"
        });
    }
};

// Donor accepts NGO request
const acceptDonation = async (req, res) => {
    try {
        const donation = await Donation.findOneAndUpdate(
            {
                _id: req.params.id,
                donor: req.user._id,
                status: "requested",
                expiryTime: { $gt: new Date() }
            },
            { status: "accepted" },
            { new: true }
        );

        if (!donation) {
            return res.status(409).json({
                message: "Request cannot be accepted"
            });
        }

        res.status(200).json({
            message: "Food request accepted",
            donation
        });

    } catch (error) {
        res.status(error.name === "CastError" ? 400 : 500).json({
            message: "Failed to accept request"
        });
    }
};

// NGO marks food as collected
const collectDonation = async (req, res) => {
    try {
        const donation = await Donation.findOneAndUpdate(
            {
                _id: req.params.id,
                requestedBy: req.user._id,
                status: "accepted",
                expiryTime: { $gt: new Date() }
            },
            { status: "collected" },
            { new: true }
        );

        if (!donation) {
            return res.status(409).json({
                message: "Donation cannot be collected"
            });
        }

        res.status(200).json({
            message: "Food collected successfully",
            donation
        });

    } catch (error) {
        res.status(error.name === "CastError" ? 400 : 500).json({
            message: "Failed to update collection status"
        });
    }
};

// Get NGO's requested donations
const getMyRequests = async (req, res) => {
    try {
        const donations = await Donation.find({
            requestedBy: req.user._id
        })
        .populate("donor", "name location")
        .sort({ createdAt: -1 });

        res.status(200).json(donations);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch requests"
        });
    }
};

module.exports = {
    createDonation,
    getAvailableDonations,
    getMyDonations,
    requestDonation,
    acceptDonation,
    collectDonation,
    getMyRequests
};
