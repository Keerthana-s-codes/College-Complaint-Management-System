const { getPool } = require("../config/db");

const listUsers = async () => {
  const pool = getPool();
  const [rows] = await pool.query(
    "SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC"
  );
  return rows.map((r) => ({
    _id: r.id,
    id: r.id,
    name: r.name,
    email: r.email,
    role: r.role,
    createdAt: r.created_at
  }));
};

const updateUserRole = async (id, role) => {
  const pool = getPool();
  await pool.query("UPDATE users SET role = ? WHERE id = ?", [role, id]);
  const [rows] = await pool.query(
    "SELECT id, name, email, role, created_at FROM users WHERE id = ? LIMIT 1",
    [id]
  );
  return rows[0]
    ? {
        _id: rows[0].id,
        id: rows[0].id,
        name: rows[0].name,
        email: rows[0].email,
        role: rows[0].role,
        createdAt: rows[0].created_at
      }
    : null;
};

module.exports = { listUsers, updateUserRole };

