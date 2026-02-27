import { NavLink } from "react-router-dom";

import PageNav from "../components/PageNav";
import styles from "./Login.module.css";

function Login() {
  return (
    <main className={styles.login}>
      <PageNav />
      <form className={styles.form}>
        <div className={styles.row}>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            placeholder="Enter Email"
            value="jack@example.com"
          />
        </div>
        <div className={styles.row}>
          {" "}
          <label htmlFor="password">Password</label>
          <input type="password" placeholder="Enter Password" value="12345" />
        </div>
        <div>
          <NavLink to="/app/cities" className="cta">
            Login
          </NavLink>
        </div>
      </form>
    </main>
  );
}

export default Login;
