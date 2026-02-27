import { NavLink } from "react-router-dom";
import styles from "./CityItem.module.css";

const formatDate = (date) =>
  new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
    weekday: "long",
  }).format(new Date(date));

function CityItem({ city, onDelete }) {
  const { cityName, emoji, date, id, position } = city;

  return (
    <li>
      <NavLink
        to={`${id}?lat=${position.lat}&lng=${position.lng}`}
        className={styles.cityItem}
      >
        <span className={styles.emoji}>{emoji}</span>
        <span className={styles.name}>{cityName}</span>
        <span className={styles.date}>{formatDate(date)}</span>
        <button
          className={styles.deleteBtn}
          onClick={(e) => {
            e.preventDefault();
            onDelete(id);
          }}
        >
          &times;
        </button>
      </NavLink>
    </li>
  );
}

export default CityItem;
