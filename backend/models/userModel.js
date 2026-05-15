const { getPool } = require("../config/db");

const toUserResponse = (row) => ({
  _id: row.id,
  id: row.id,
  name: row.name,
  email: row.email,
  role: row.role,
  createdAt: row.created_at
});

const findUserByEmail = async (email) => {
  const pool = getPool();
  const [rows] = await pool.query("SELECT * FROM users WHERE email = ? LIMIT 1", [email]);
  return rows[0] || null;
};

const findUserById = async (id) => {
  const pool = getPool();
  const [rows] = await pool.query("SELECT * FROM users WHERE id = ? LIMIT 1", [id]);
  return rows[0] || null;
};

const createUser = async ({ name, email, password, role = "user" }) => {
  const pool = getPool();
  const [result] = await pool.query(
    "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
    [name, email, password, role]
  );
  return findUserById(result.insertId);
};

const updateUser = async (id, { name, password }) => {
  const pool = getPool();
  const fields = [];
  const values = [];

  if (name !== undefined) {
    fields.push("name = ?");
    values.push(name);
  }
  if (password !== undefined) {
    fields.push("password = ?");
    values.push(password);
  }

  if (!fields.length) {
    return findUserById(id);
  }

  values.push(id);
  await pool.query(`UPDATE users SET ${fields.join(", ")} WHERE id = ?`, values);
  return findUserById(id);
};

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
  toUserResponse,
  updateUser
};
