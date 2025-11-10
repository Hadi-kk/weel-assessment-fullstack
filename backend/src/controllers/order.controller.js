import OrderModel from "../models/order.model.js";

export async function createOrder(req, res) {
  const {
    type,
    status = "PENDING",
    name,
    address,
    car_plate,
    pickup_datetime,
    delivery_datetime,
    curbside_datetime,
  } = req.body;

  if (!type) {
    return res.status(400).json({ error: "Order type is required" });
  }

  const validTypes = ["IN_STORE", "DELIVERY", "CURBSIDE"];
  if (!validTypes.includes(type)) {
    return res.status(400).json({
      error: `Invalid order type. Must be one of: ${validTypes.join(", ")}`,
    });
  }

  if (type === "IN_STORE") {
    if (!name || !pickup_datetime) {
      return res.status(400).json({
        error: "IN_STORE orders require: name, pickup_datetime",
      });
    }
  } else if (type === "DELIVERY") {
    if (!address || !delivery_datetime) {
      return res.status(400).json({
        error: "DELIVERY orders require: address, delivery_datetime",
      });
    }
  } else if (type === "CURBSIDE") {
    if (!name || !car_plate || !curbside_datetime) {
      return res.status(400).json({
        error: "CURBSIDE orders require: name, car_plate, curbside_datetime",
      });
    }
  }

  try {
    const order = await OrderModel.create({
      userId: req.user.id,
      type,
      status,
      name,
      address,
      car_plate,
      pickup_datetime,
      delivery_datetime,
      curbside_datetime,
    });
    res.status(201).json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
}

export async function getOrder(req, res) {
  try {
    const order = await OrderModel.findById(req.params.id, req.user.id);
    if (!order) return res.status(404).json({ error: "Order not found" });
    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
}

export async function getOrders(req, res) {
  try {
    const orders = await OrderModel.findAll(req.user.id);
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
}

export async function updateOrder(req, res) {
  const allowed = [
    "status",
    "name",
    "address",
    "car_plate",
    "pickup_datetime",
    "delivery_datetime",
    "curbside_datetime",
  ];
  const fields = {};
  for (const key of allowed) {
    if (req.body[key] != null) fields[key] = req.body[key];
  }
  if (Object.keys(fields).length === 0)
    return res.status(400).json({ error: "No updatable fields provided" });
  try {
    const updated = await OrderModel.update(req.params.id, req.user.id, fields);
    if (!updated) return res.status(404).json({ error: "Order not found" });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
}
