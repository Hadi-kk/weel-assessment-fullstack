import { Button, Form, Input, DatePicker } from "antd";
import {
  ShopOutlined,
  TruckOutlined,
  BarcodeOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import OrderDetailView from "./OrderDetailView";

const OrderTypeButton = ({ icon: Icon, label, onClick }) => {
  const onHover = (e) => {
    e.currentTarget.style.backgroundColor = "rgba(1, 195, 161, 0.25)";
    e.currentTarget.style.borderColor = "#01c3a1";
    e.currentTarget.style.transform = "translateY(-4px)";
    e.currentTarget.style.boxShadow = "0 8px 16px rgba(1, 195, 161, 0.2)";
  };

  const onHoverEnd = (e) => {
    e.currentTarget.style.backgroundColor = "rgba(1, 195, 161, 0.15)";
    e.currentTarget.style.borderColor = "rgba(1, 195, 161, 0.3)";
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = "none";
  };

  return (
    <Button
      onClick={onClick}
      style={{
        width: 160,
        height: 160,
        backgroundColor: "rgba(1, 195, 161, 0.15)",
        border: "2px solid rgba(1, 195, 161, 0.3)",
        borderRadius: 12,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
        fontSize: 16,
        fontWeight: 500,
        transition: "all 0.3s ease",
      }}
      onMouseEnter={onHover}
      onMouseLeave={onHoverEnd}
    >
      <Icon style={{ fontSize: 48, color: "#01c3a1" }} />
      <span style={{ color: "#01c3a1" }}>{label}</span>
    </Button>
  );
};

export default function OrderFormColumn({
  orderType,
  setOrderType,
  onSubmit,
  loading,
  viewMode,
  selectedOrder,
  onCloseDetail,
}) {
  const [form] = Form.useForm();

  if (viewMode === "detail" && selectedOrder) {
    return <OrderDetailView order={selectedOrder} onClose={onCloseDetail} />;
  }

  const heading = <h1>How would you like to receive your order?</h1>;

  if (!orderType) {
    return (
      <div style={{ textAlign: "center" }}>
        {heading}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "24px",
            marginTop: 40,
            flexWrap: "wrap",
          }}
        >
          <OrderTypeButton
            icon={ShopOutlined}
            label="In Store"
            onClick={() => setOrderType("IN_STORE")}
          />
          <OrderTypeButton
            icon={TruckOutlined}
            label="Delivery"
            onClick={() => setOrderType("DELIVERY")}
          />
          <OrderTypeButton
            icon={BarcodeOutlined}
            label="Curbside"
            onClick={() => setOrderType("CURBSIDE")}
          />
        </div>
      </div>
    );
  }

  let fields = [];
  if (orderType === "IN_STORE") {
    fields = [
      { name: "name", label: "Name", required: true },
      {
        name: "pickup_datetime",
        label: "Pickup Date/Time",
        required: true,
        type: "datetime",
      },
    ];
  } else if (orderType === "DELIVERY") {
    fields = [
      { name: "address", label: "Address", required: true },
      {
        name: "delivery_datetime",
        label: "Delivery Date/Time",
        required: true,
        type: "datetime",
      },
    ];
  } else if (orderType === "CURBSIDE") {
    fields = [
      { name: "name", label: "Name", required: true },
      { name: "car_plate", label: "Car License Plate", required: true },
      {
        name: "curbside_datetime",
        label: "Pickup Date/Time",
        required: true,
        type: "datetime",
      },
    ];
  }

  return (
    <div>
      <h2 style={{ textAlign: "center" }}>{orderType}</h2>
      <Form form={form} layout="vertical" onFinish={onSubmit}>
        {fields.map((field) => (
          <Form.Item
            key={field.name}
            name={field.name}
            label={field.label}
            rules={[
              { required: field.required, message: `${field.label} required` },
              field.type === "datetime"
                ? {
                    validator: (_, value) =>
                      value && value.isAfter(dayjs())
                        ? Promise.resolve()
                        : Promise.reject("Date/time must be in the future"),
                  }
                : {},
            ]}
          >
            {field.type === "datetime" ? (
              <DatePicker
                showTime
                disabledDate={(date) => date && date < dayjs().startOf("day")}
              />
            ) : (
              <Input />
            )}
          </Form.Item>
        ))}
        <Form.Item>
          <Button type="primary" htmlType="submit" loading={loading} block>
            Submit
          </Button>
        </Form.Item>
      </Form>
      <Button
        onClick={() => setOrderType(null)}
        style={{ marginTop: 16 }}
        block
      >
        Back
      </Button>
    </div>
  );
}
