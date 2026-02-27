import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import styles from "./City.module.css";

function City({ cities }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const lat = searchParams.get("lat");
  const lng = searchParams.get("lng");

  const { id } = useParams();
  const [myCity, setMyCity] = useState({});

  useEffect(
    function () {
      cities.filter((city) =>
        Number(city.id) === Number(id) ? setMyCity(city) : "",
      );
    },
    [cities, id],
  );

  const dateObj = new Date(myCity.date);

  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };

  const formattedDate = dateObj.toLocaleDateString("en-US", options);

  console.log(formattedDate);
  return (
    <div className={`${styles.city}`}>
      <h3>
        Position: {lat}, {lng}
      </h3>

      <button onClick={() => setSearchParams({ lat: 23, lng: 50 })}>
        Change Position
      </button>
      {/* <div className={styles.row}>
        <h6>CITY NAME</h6>
        <h3>
          <span>{myCity.emoji}</span> {myCity.cityName}
        </h3>
      </div>
      <div className={styles.row}>
        <h6>YOU WENT TO {myCity.cityName}</h6>
        <p>{formattedDate}</p>
      </div>
      {myCity.notes ? (
        <div className={styles.row}>
          <h6>YOUR NOTES</h6>
          <p>{myCity.notes}</p>
        </div>
      ) : (
        ""
      )}

      <div className={styles.row}>
        <h6>LEARN MORE</h6>
        <a
          href={`https://en.wikipedia.org/wiki/${myCity.cityName}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Check out {myCity.cityName} on Wikipedia →
        </a>
      </div> */}
    </div>
  );
}

export default City;
