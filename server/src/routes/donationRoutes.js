
const express = require("express");

const {
    createDonation,
    getAvailableDonations,
    getMyDonations,
    requestDonation,
    acceptDonation,
    collectDonation,
    getMyRequests
} = require("../controllers/donationController");

const {
    protect,
    authorize
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, authorize("donor"), createDonation);

router.get("/available", protect, authorize("ngo"), getAvailableDonations);

router.get("/my-donations", protect, authorize("donor"), getMyDonations);

router.get("/my-requests", protect, authorize("ngo"), getMyRequests);

router.patch("/:id/request", protect, authorize("ngo"), requestDonation);

router.patch("/:id/accept", protect, authorize("donor"), acceptDonation);

router.patch("/:id/collect", protect, authorize("ngo"), collectDonation);

module.exports = router;
