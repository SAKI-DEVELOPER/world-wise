import { NavLink } from "react-router-dom";
import styles from "./Logo.module.css";

function Logo() {
  return (
    <NavLink to="/">
      {" "}
      <img className={styles.logo} src="/logo.png" alt="logo" />
    </NavLink>
  );
}

export default Logo;
