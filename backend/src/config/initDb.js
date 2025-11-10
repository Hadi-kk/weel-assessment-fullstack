import { query } from "./database.js";
import bcrypt from "bcryptjs";

async function setupDb() {
  await query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await query(`
    CREATE TABLE IF NOT EXISTS orders (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      type VARCHAR(50) NOT NULL,
      status VARCHAR(50) NOT NULL DEFAULT 'PENDING',
      
      name VARCHAR(255),
      pickup_datetime TIMESTAMP,
      address TEXT,
      delivery_datetime TIMESTAMP,
      car_plate VARCHAR(50),
      curbside_datetime TIMESTAMP,
      
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const email = "demo@weel.com";
  const res = await query("SELECT id FROM users WHERE email = $1", [email]);
  if (res.rowCount === 0) {
    const hash = await bcrypt.hash("password123", 10);
    await query("INSERT INTO users (email, password_hash) VALUES ($1, $2)", [
      email,
      hash,
    ]);
    console.log("✨ Seeded demo user: demo@weel.com / password123");
  }
}

export { setupDb };
