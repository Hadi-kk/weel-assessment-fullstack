import { query } from "../config/database.js";

const OrderModel = {
  async create(orderData) {
    const {
      userId,
      type,
      status = "PENDING",
      name,
      address,
      car_plate,
      pickup_datetime,
      delivery_datetime,
      curbside_datetime,
    } = orderData;

    const res = await query(
      `INSERT INTO orders 
        (user_id, type, status, name, address, car_plate, pickup_datetime, delivery_datetime, curbside_datetime) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) 
       RETURNING *`,
      [
        userId,
        type,
        status,
        name || null,
        address || null,
        car_plate || null,
        pickup_datetime || null,
        delivery_datetime || null,
        curbside_datetime || null,
      ]
    );
    return res.rows[0];
  },

  async findById(id, userId) {
    const res = await query(
      "SELECT * FROM orders WHERE id = $1 AND user_id = $2",
      [id, userId]
    );
    return res.rows[0];
  },

  async findAll(userId) {
    const res = await query(
      "SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC",
      [userId]
    );
    return res.rows;
  },

  async update(id, userId, fields) {
    const setParts = [];
    const values = [];
    let idx = 1;

    fields.updated_at = new Date();

    for (const [k, v] of Object.entries(fields)) {
      setParts.push(`${k} = $${idx++}`);
      values.push(v);
    }
    values.push(id);
    values.push(userId);
    const sql = `UPDATE orders SET ${setParts.join(
      ", "
    )} WHERE id = $${idx++} AND user_id = $${idx} RETURNING *`;
    const res = await query(sql, values);
    return res.rows[0];
  },
};

export default OrderModel;
