import Topbar from "./Topbar/Topbar";
import { Outlet } from "react-router";
import Footer from "./Footer/Footer";

const Layout = () => {
  return (
    <div className="flex flex-col">
      <Topbar />
      <Outlet />
      <Footer />
    </div>
  );
};

export default Layout;
