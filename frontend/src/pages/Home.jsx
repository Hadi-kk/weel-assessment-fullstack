import { App, Card, Row, Col } from "antd";
import { useState, useEffect } from "react";
import { api } from "../services/api";
import OrdersColumn from "../components/OrdersColumn";
import OrderFormColumn from "../components/OrderFormColumn";

export default function HomePage() {
  const [orderType, setOrderType] = useState(null);
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [viewMode, setViewMode] = useState("place-order");
  const { message } = App.useApp();
  const [loading, setLoading] = useState(false);

  const fetchOrders = () => {
    setOrdersLoading(true);
    api
      .getOrders()
      .then((data) => setOrders(data))
      .catch(() => setOrders([]))
      .finally(() => setOrdersLoading(false));
  };

  useEffect(() => {
    let isMounted = true;

    if (isMounted) {
      fetchOrders();
    }

    return () => {
      isMounted = false;
    };
  }, []);

  const submitOrder = async (values) => {
    setLoading(true);
    try {
      const payload = { type: orderType, ...values };
      const order = await api.createOrder(payload);

      message.success("Order created successfully!");
      fetchOrders();

      setSelectedOrderId(order.id);
      setSelectedOrder(order);
      setViewMode("detail");
      setOrderType(null);
    } catch (e) {
      message.error(e?.response?.data?.error || "Create failed");
    } finally {
      setLoading(false);
    }
  };

  const selectOrder = async (orderId) => {
    setSelectedOrderId(orderId);
    setViewMode("detail");
    try {
      const order = await api.getOrder(orderId);
      setSelectedOrder(order);
    } catch (e) {
      message.error("Failed to load order details");
      setViewMode("place-order");
      setSelectedOrderId(null);
    }
  };

  const searchOrder = async (searchId) => {
    try {
      const order = await api.getOrder(searchId);
      setSelectedOrderId(order.id);
      setSelectedOrder(order);
      setViewMode("detail");
      message.success(`Order #${searchId} found`);
    } catch (e) {
      message.error(`Order #${searchId} not found`);
    }
  };

  const closeDetail = () => {
    setViewMode("place-order");
    setSelectedOrderId(null);
    setSelectedOrder(null);
    setOrderType(null);
  };

  return (
    <div className="centered-card">
      <Card>
        <Row gutter={0}>
          <Col xs={24} md={8} style={{ position: "relative", padding: "24px" }}>
            <OrdersColumn
              orders={orders}
              loading={ordersLoading}
              selectedOrderId={selectedOrderId}
              onSelectOrder={selectOrder}
              onSearchOrder={searchOrder}
            />
            <div className="vertical-divider" />
          </Col>
          <Col xs={24} md={16} style={{ padding: "24px" }}>
            <OrderFormColumn
              orderType={orderType}
              setOrderType={setOrderType}
              onSubmit={submitOrder}
              loading={loading}
              viewMode={viewMode}
              selectedOrder={selectedOrder}
              onCloseDetail={closeDetail}
            />
          </Col>
        </Row>
      </Card>
    </div>
  );
}
