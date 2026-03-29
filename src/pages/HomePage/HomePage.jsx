import "./HomePage.scss";

import { CountriesList, FilterDropdown } from "../../components";
import { useState, useEffect } from "react";

export function HomePage() {
  const [filteredArr, setFilteredArr] = useState(null)
  const [countries, setCountries] = useState(null);

  const baseUrl = "https://restcountries.com/v3.1/";
  const urlAll = "all?fields=";

  useEffect(() => {
    fetch(baseUrl + urlAll + "name,capital,flags,population,region,cca3")
      .then((res) => res.json())
      .then((data) => {
        setCountries(data);
      });
  }, []);

  return (
    <main>
      <div className="container">
        <div className="filters">
          <FilterDropdown countries={countries} setFilteredArr={setFilteredArr} />
        </div>
        <CountriesList countries={filteredArr || countries} />
      </div>
    </main>
  );
}
