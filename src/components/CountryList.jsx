import styles from "./CountryList.module.css";
import CountryItem from "./CountryItem";

function CountryList({ countries }) {
  const NonDuplicate = countries.reduce((arr, city) => {
    if (!arr.map((el) => el.country).includes(city.country))
      return [...arr, { country: city.country, emoji: city.emoji }];
    else return arr;
  }, []);

  return (
    <ul className={styles.countryList}>
      {NonDuplicate.map((country) => (
        <CountryItem country={country} />
      ))}
    </ul>
  );
}

export default CountryList;
