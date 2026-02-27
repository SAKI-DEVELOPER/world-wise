import styles from "./CityList.module.css";
import CityItem from "./CityItem";
import Message from "./Message";

function CityList({ cities, isLoading, setCities }) {
  function deleteCity(id) {
    const updatedCities = cities.filter(
      (city) => Number(city.id) !== Number(id),
    );

    setCities(updatedCities);
  }
  return (
    <ul className={styles.cityList}>
      {cities.length > 0 ? (
        cities.map((city) => (
          <CityItem city={city} onDelete={deleteCity} key={city.id} />
        ))
      ) : (
        <Message />
      )}
    </ul>
  );
}

export default CityList;
