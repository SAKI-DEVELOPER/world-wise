import styles from "./Message.module.css";

function Message() {
  return (
    <p className={styles.message}>
      <span>👋</span> Add your first city by clicking on a city on the map
    </p>
  );
}

export default Message;
