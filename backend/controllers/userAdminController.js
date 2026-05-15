const asyncHandler = require("express-async-handler");
const { listUsers, updateUserRole } = require("../models/adminUserModel");

const getUsers = asyncHandler(async (req, res) => {
  const users = await listUsers();
  return res.json(users);
});

const patchUserRole = asyncHandler(async (req, res) => {
  const { role } = req.body;
  if (!role || !["user", "admin"].includes(role)) {
    return res.status(400).json({ message: "role must be 'user' or 'admin'" });
  }

  const updated = await updateUserRole(req.params.id, role);
  if (!updated) return res.status(404).json({ message: "User not found" });
  return res.json(updated);
});

module.exports = { getUsers, patchUserRole };

