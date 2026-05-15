const mysql = require("mysql2/promise");

let pool;

const connectDB = async () => {
  try {
    pool = mysql.createPool({
      host: process.env.DB_HOST || "localhost",
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASSWORD || "",
      database: process.env.DB_NAME || "complaint_management_system",
      waitForConnections: true,
      connectionLimit: 10
    });

    await pool.query("SELECT 1");
    console.log("MySQL connected successfully");
    await initializeSchema();
  } catch (error) {
    console.error(`MySQL connection failed: ${error.message}`);
    process.exit(1);
  }
};

const initializeSchema = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(120) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      role ENUM('user', 'admin') DEFAULT 'user',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS complaints (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      title VARCHAR(200) NOT NULL,
      description TEXT NOT NULL,
      category VARCHAR(100) DEFAULT 'General',
      ticket_id VARCHAR(40) NOT NULL UNIQUE,
      status ENUM('Pending', 'In Progress', 'Resolved') DEFAULT 'Pending',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      CONSTRAINT fk_complaint_user FOREIGN KEY (user_id)
      REFERENCES users(id) ON DELETE CASCADE
    )
  `);

  await ensureComplaintColumns();
};

const ensureComplaintColumns = async () => {
  try {
    await pool.query(`
      ALTER TABLE complaints
      ADD COLUMN admin_remarks TEXT NULL
    `);
  } catch (err) {
    if (err.code !== "ER_DUP_FIELDNAME" && err.errno !== 1060) {
      console.warn("Could not add admin_remarks column:", err.message);
    }
  }
};

const getPool = () => pool;

module.exports = { connectDB, getPool };
