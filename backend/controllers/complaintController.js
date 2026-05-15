const asyncHandler = require("express-async-handler");
const generateTicketId = require("../utils/generateTicketId");
const {
  createComplaint: createComplaintRecord,
  getComplaintById: getComplaintByIdRecord,
  getComplaints: getComplaintRecords,
  updateComplaint: updateComplaintRecord,
  removeComplaint
} = require("../models/complaintModel");

const createComplaint = asyncHandler(async (req, res) => {
  const { title, description, category } = req.body;

  if (!title || !description) {
    return res.status(400).json({ message: "Title and description are required" });
  }

  const complaint = await createComplaintRecord({
    userId: req.user.id,
    title,
    description,
    category: category || "General",
    ticketId: generateTicketId()
  });

  return res.status(201).json(complaint);
});

const getComplaints = asyncHandler(async (req, res) => {
  const { status, ticketId } = req.query;

  const complaints = await getComplaintRecords({
    role: req.user.role,
    userId: req.user.id,
    status,
    ticketId
  });

  return res.json(complaints);
});

const getComplaintById = asyncHandler(async (req, res) => {
  const complaint = await getComplaintByIdRecord(req.params.id);
  if (!complaint) {
    return res.status(404).json({ message: "Complaint not found" });
  }

  const complaintOwnerId = complaint.userId?._id || complaint.userId;
  if (req.user.role !== "admin" && String(complaintOwnerId) !== String(req.user.id)) {
    return res.status(403).json({ message: "Access denied" });
  }

  return res.json(complaint);
});

const updateComplaint = asyncHandler(async (req, res) => {
  const complaint = await getComplaintByIdRecord(req.params.id);
  if (!complaint) {
    return res.status(404).json({ message: "Complaint not found" });
  }

  const complaintOwnerId = complaint.userId?._id || complaint.userId;
  const isOwner = String(complaintOwnerId) === String(req.user.id);
  if (!isOwner && req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied" });
  }

  const updates = {};
  if (req.user.role === "admin") {
    if (req.body.status) updates.status = req.body.status;
    if (req.body.adminRemarks !== undefined) updates.adminRemarks = req.body.adminRemarks;
  }

  if (isOwner) {
    if (req.body.title) updates.title = req.body.title;
    if (req.body.description) updates.description = req.body.description;
    if (req.body.category) updates.category = req.body.category;
  }

  const updatedComplaint = await updateComplaintRecord(req.params.id, updates);

  return res.json(updatedComplaint);
});

const deleteComplaint = asyncHandler(async (req, res) => {
  const complaint = await getComplaintByIdRecord(req.params.id);
  if (!complaint) {
    return res.status(404).json({ message: "Complaint not found" });
  }

  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Only admin can delete complaints" });
  }

  await removeComplaint(req.params.id);
  return res.json({ message: "Complaint deleted successfully" });
});

module.exports = {
  createComplaint,
  getComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint
};
