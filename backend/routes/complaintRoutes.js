const express = require("express");
const {
  createComplaint,
  getComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint
} = require("../controllers/complaintController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);
router.route("/").post(createComplaint).get(getComplaints);
router.route("/:id").get(getComplaintById).put(updateComplaint).delete(deleteComplaint);

module.exports = router;
