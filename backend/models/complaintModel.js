const { getPool } = require("../config/db");

const mapComplaint = (row) => ({
  _id: row.id,
  id: row.id,
  userId: row.user_name
    ? {
        _id: row.user_id,
        id: row.user_id,
        name: row.user_name,
        email: row.user_email
      }
    : row.user_id,
  title: row.title,
  description: row.description,
  category: row.category,
  ticketId: row.ticket_id,
  status: row.status,
  adminRemarks: row.admin_remarks || null,
  createdAt: row.created_at,
  updatedAt: row.updated_at
});

const createComplaint = async ({ userId, title, description, category, ticketId }) => {
  const pool = getPool();
  const [result] = await pool.query(
    "INSERT INTO complaints (user_id, title, description, category, ticket_id) VALUES (?, ?, ?, ?, ?)",
    [userId, title, description, category, ticketId]
  );
  return getComplaintById(result.insertId);
};

const getComplaintById = async (id) => {
  const pool = getPool();
  const [rows] = await pool.query(
    `SELECT c.*, u.name AS user_name, u.email AS user_email
     FROM complaints c
     JOIN users u ON c.user_id = u.id
     WHERE c.id = ? LIMIT 1`,
    [id]
  );
  return rows[0] ? mapComplaint(rows[0]) : null;
};

const getComplaints = async ({ role, userId, status, ticketId }) => {
  const pool = getPool();
  let query = `
    SELECT c.*, u.name AS user_name, u.email AS user_email
    FROM complaints c
    JOIN users u ON c.user_id = u.id
    WHERE 1=1
  `;
  const params = [];

  if (role !== "admin") {
    query += " AND c.user_id = ?";
    params.push(userId);
  }
  if (status) {
    query += " AND c.status = ?";
    params.push(status);
  }
  if (ticketId) {
    query += " AND c.ticket_id = ?";
    params.push(ticketId);
  }
  query += " ORDER BY c.created_at DESC";

  const [rows] = await pool.query(query, params);
  return rows.map(mapComplaint);
};

const updateComplaint = async (id, updates) => {
  const pool = getPool();
  const fields = [];
  const values = [];

  if (updates.title) {
    fields.push("title = ?");
    values.push(updates.title);
  }
  if (updates.description) {
    fields.push("description = ?");
    values.push(updates.description);
  }
  if (updates.category) {
    fields.push("category = ?");
    values.push(updates.category);
  }
  if (updates.status) {
    fields.push("status = ?");
    values.push(updates.status);
  }
  if (updates.adminRemarks !== undefined) {
    fields.push("admin_remarks = ?");
    values.push(updates.adminRemarks);
  }

  if (!fields.length) {
    return getComplaintById(id);
  }

  values.push(id);
  await pool.query(`UPDATE complaints SET ${fields.join(", ")} WHERE id = ?`, values);
  return getComplaintById(id);
};

const removeComplaint = async (id) => {
  const pool = getPool();
  await pool.query("DELETE FROM complaints WHERE id = ?", [id]);
};

module.exports = {
  createComplaint,
  getComplaintById,
  getComplaints,
  updateComplaint,
  removeComplaint
};
