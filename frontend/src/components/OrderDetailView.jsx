import { Descriptions, Button, Tag } from "antd";
import dayjs from "dayjs";

export default function OrderDetailView({ order, onClose }) {
  if (!order) return null;

  const typeLabel = (type) => {
    return type.replace("_", " ");
  };

  const statusColor = (status) => {
    const statusMap = {
      PENDING: "orange",
      CONFIRMED: "blue",
      COMPLETED: "green",
      CANCELLED: "red",
    };
    return statusMap[status] || "default";
  };

  return (
    <div>
      <h2 style={{ marginBottom: 24 }}>Order #{order.id}</h2>

      <Descriptions bordered column={1}>
        <Descriptions.Item label="Order Type">
          {typeLabel(order.type)}
        </Descriptions.Item>
        <Descriptions.Item label="Status">
          <Tag color={statusColor(order.status)}>
            {order.status || "PENDING"}
          </Tag>
        </Descriptions.Item>

        {order.name && (
          <Descriptions.Item label="Name">{order.name}</Descriptions.Item>
        )}

        {order.address && (
          <Descriptions.Item label="Address">{order.address}</Descriptions.Item>
        )}

        {order.car_plate && (
          <Descriptions.Item label="Car License Plate">
            {order.car_plate}
          </Descriptions.Item>
        )}

        {order.pickup_datetime && (
          <Descriptions.Item label="Pickup Date/Time">
            {dayjs(order.pickup_datetime).format("DD-MM-YYYY HH:mm")}
          </Descriptions.Item>
        )}

        {order.delivery_datetime && (
          <Descriptions.Item label="Delivery Date/Time">
            {dayjs(order.delivery_datetime).format("DD-MM-YYYY HH:mm")}
          </Descriptions.Item>
        )}

        {order.curbside_datetime && (
          <Descriptions.Item label="Curbside Pickup Date/Time">
            {dayjs(order.curbside_datetime).format("DD-MM-YYYY HH:mm")}
          </Descriptions.Item>
        )}

        {order.created_at && (
          <Descriptions.Item label="Created At">
            {dayjs(order.created_at).format("DD-MM-YYYY HH:mm")}
          </Descriptions.Item>
        )}
      </Descriptions>

      <Button onClick={onClose} style={{ marginTop: 24 }} block>
        Back
      </Button>
    </div>
  );
}
