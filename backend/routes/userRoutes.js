const express = require("express");
const { protect, adminOnly } = require("../middleware/authMiddleware");
const { getUsers, patchUserRole } = require("../controllers/userAdminController");

const router = express.Router();

router.use(protect, adminOnly);
router.get("/", getUsers);
router.patch("/:id/role", patchUserRole);

module.exports = router;

