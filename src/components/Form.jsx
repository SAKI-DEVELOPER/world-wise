import Button from "./Button";
import styles from "./Form.module.css";

function Form() {
  return (
    <form className={styles.form}>
      <div className={styles.row}>
        <label htmlFor="cityName">City Name</label>
        <input type="text" value="Pattada" />
      </div>
      <div className={styles.row}>
        <label htmlFor="date">When did you go to Pattada?</label>
        <input type="date" value="27/02/2026" />
      </div>

      <div className={styles.row}>
        <label htmlFor="note">Notes about your trip to Pattada</label>
        <textarea name="note" id="note"></textarea>
      </div>

      <div className={styles.row}>
        <Button type={"primary"}>Add</Button>
        <Button type={"back"}>← Back</Button>
      </div>
    </form>
  );
}

export default Form;
