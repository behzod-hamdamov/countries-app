import "./HomePage.scss";

import { CountriesList, FilterDropdown, SearchInput } from "../../components";
import { useState, useEffect } from "react";

export function HomePage() {
  const [searchedArr, setSearchedArr] = useState(null)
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

  useEffect(() => {
    setFilteredArr(null)
  }, [countries])

  useEffect(() => {
    setSearchedArr(null)
  }, [filteredArr || countries])

  return (
    <main>
      <div className="container">
        <div className="filters">
          <SearchInput countries={filteredArr || countries} setSearchedArr={setSearchedArr} />
          <FilterDropdown countries={countries} setFilteredArr={setFilteredArr} />
        </div>
        <CountriesList countries={searchedArr || filteredArr || countries} />
      </div>
    </main>
  );
}
