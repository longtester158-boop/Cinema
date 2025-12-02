const sql = require('mssql');
const path = require('path');
// Load .env placed next to this file (web/src/server/.env)
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const port = process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : undefined;
const instanceName = process.env.DB_INSTANCE || undefined;

const config = {
  server: process.env.DB_SERVER,
  // only include port if provided; named instances use instanceName instead
  port: port,
  database: process.env.DB_DATABASE,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  options: {
    encrypt: false, // Để true nếu dùng Azure SQL
    trustServerCertificate: true, // Bỏ qua certificate validation
    enableArithAbort: true,
    connectionTimeout: 30000,
    requestTimeout: 30000,
    // if using a named instance (e.g., SERVERNAME\INSTANCENAME), set instanceName
    instanceName: instanceName
  },
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000
  }
};

let pool = null;

async function getConnection() {
  try {
    if (pool) {
      return pool;
    }
    pool = await sql.connect(config);
    console.log('✅ Đã kết nối SQL Server thành công!');
    return pool;
  } catch (error) {
    console.error('❌ Lỗi kết nối SQL Server:', error.message);
    throw error;
  }
}

// Test connection khi khởi động
getConnection().catch(err => {
  console.error('Không thể kết nối database:', err);
  process.exit(1);
});

module.exports = {
  sql,
  getConnection
};
