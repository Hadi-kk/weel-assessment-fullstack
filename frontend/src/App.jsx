import "./App.css";
import { App as AntApp, ConfigProvider } from "antd";
import AppRoutes from "./routes";
import logo from "./assets/logo-rect.png";

function App() {
  return (
    <div className="background-logo-layout">
      <img src={logo} alt="Logo" className="background-logo" />
      <ConfigProvider theme={{ token: { colorPrimary: "#01c3a1" } }}>
        <AntApp>
          <div className="centered-card">
            <AppRoutes />
          </div>
        </AntApp>
      </ConfigProvider>
    </div>
  );
}

export default App;
