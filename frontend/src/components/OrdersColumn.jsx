import { List, Spin, Empty, Input } from "antd";
import { useState } from "react";

const { Search } = Input;

export default function OrdersColumn({
  orders,
  loading,
  selectedOrderId,
  onSelectOrder,
  onSearchOrder,
}) {
  const [searchValue, setSearchValue] = useState("");

  const doSearch = () => {
    if (searchValue.trim()) {
      onSearchOrder(searchValue.trim());
    }
  };

  return (
    <div>
      <h2>Existing Orders</h2>
      <Search
        placeholder="Search by Order ID"
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        onSearch={doSearch}
        enterButton="Go"
        style={{ marginBottom: 16, marginTop: 8 }}
      />
      <div style={{ maxHeight: "500px", overflowY: "auto" }}>
        {loading ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: 200,
            }}
          >
            <Spin />
          </div>
        ) : orders.length === 0 ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: 200,
            }}
          >
            <Empty description="No orders placed" />
          </div>
        ) : (
          <List
            dataSource={orders}
            renderItem={(order) => (
              <List.Item
                key={order.id}
                onClick={() => onSelectOrder(order.id)}
                style={{
                  cursor: "pointer",
                  backgroundColor:
                    selectedOrderId === order.id
                      ? "rgba(1, 195, 161, 0.1)"
                      : "transparent",
                  borderLeft:
                    selectedOrderId === order.id
                      ? "3px solid #01c3a1"
                      : "3px solid transparent",
                  padding: "12px 16px",
                  transition: "all 0.2s ease",
                }}
              >
                <List.Item.Meta
                  title={`Order #${order.id}`}
                  description={`${order.type.replace("_", " ")} - ${
                    order.status || "Pending"
                  }`}
                />
              </List.Item>
            )}
          />
        )}
      </div>
    </div>
  );
}
