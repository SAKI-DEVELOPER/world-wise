import styles from "./Button.module.css";

function Button({ children, type }) {
  return (
    <button className={`${styles.btn} ${styles[type]} cta`}>{children}</button>
  );
}

export default Button;
