import { Layout, Button, Spin } from "antd";
import { LogoutOutlined } from "@ant-design/icons";
import { useAuth } from "../context/AuthContext";
import { Outlet, useNavigate } from "react-router-dom";

const { Content } = Layout;

export default function ProtectedLayout() {
  const { user, logout, loading } = useAuth();
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate("/login");
  };

  if (loading) {
    return <Spin size="large" />;
  }
  if (!user) {
    navigate("/login");
    return null;
  }

  return (
    <Layout>
      <div className="protected-header">
        <Button
          type="text"
          size="small"
          icon={<LogoutOutlined />}
          onClick={onLogout}
        >
          Logout
        </Button>
      </div>
      <Content>
        <Outlet />
      </Content>
    </Layout>
  );
}
