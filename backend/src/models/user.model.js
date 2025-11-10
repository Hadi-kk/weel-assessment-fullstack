import { query } from "../config/database.js";

const UserModel = {
  async findByEmail(email) {
    const res = await query(
      "SELECT id, email, password_hash FROM users WHERE email = $1",
      [email]
    );
    return res.rows[0];
  },
  async findById(id) {
    const res = await query(
      "SELECT id, email, created_at FROM users WHERE id = $1",
      [id]
    );
    return res.rows[0];
  },
};

export default UserModel;
