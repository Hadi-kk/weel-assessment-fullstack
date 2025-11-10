import { query } from "./database.js";

async function migrate() {
  try {
    console.log("Starting migration...");

    await query("DROP TABLE IF EXISTS orders CASCADE");
    console.log("Dropped old orders table");

    await query(`
      CREATE TABLE orders (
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

    console.log("Migration completed successfully!");
  } catch (err) {
    console.error("Migration failed:", err);
    throw err;
  }
}

export { migrate };
