const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const asyncHandler = require("express-async-handler");
const { createUser, findUserByEmail, toUserResponse, updateUser } = require("../models/userModel");

const createToken = (id, role) =>
  jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: "7d" });

const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const existingUser = await findUserByEmail(email);
  if (existingUser) {
    return res.status(400).json({ message: "Email already registered" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await createUser({
    name,
    email,
    password: hashedPassword
  });

  return res.status(201).json({
    ...toUserResponse(user),
    token: createToken(user.id, user.role)
  });
});

const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const user = await findUserByEmail(email);
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const validPassword = await bcrypt.compare(password, user.password);
  if (!validPassword) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  return res.json({
    ...toUserResponse(user),
    token: createToken(user.id, user.role)
  });
});

const getProfile = asyncHandler(async (req, res) => {
  return res.json(req.user);
});

const updateProfile = asyncHandler(async (req, res) => {
  const { name, password } = req.body;
  const payload = {};

  if (name !== undefined && String(name).trim()) {
    payload.name = String(name).trim();
  }
  if (password !== undefined && String(password).length > 0) {
    if (String(password).length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }
    payload.password = await bcrypt.hash(String(password), 10);
  }

  if (!Object.keys(payload).length) {
    return res.status(400).json({ message: "Nothing to update" });
  }

  const updated = await updateUser(req.user.id, payload);
  return res.json(toUserResponse(updated));
});

module.exports = { registerUser, loginUser, getProfile, updateProfile };
