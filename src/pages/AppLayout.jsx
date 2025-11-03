import SideBar from "../components/SideBar";
import Map from "../components/Map";

import Styles from "./AppLayout.module.css";
import User from "../components/User";

function AppLayout() {
  return (
    <div className={Styles.app}>
      <SideBar />
      <Map />
      <User />
    </div>
  );
}

export default AppLayout;
