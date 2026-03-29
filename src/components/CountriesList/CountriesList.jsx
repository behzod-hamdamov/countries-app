import "./CountriesList.scss";

import { useEffect, useState } from "react";

import { CountryCard } from "../CountryCard/CountryCard";

export function CountriesList() {
  const [countries, setCountries] = useState(null);

  const baseUrl = "https://restcountries.com/v3.1/";
  const urlAll = "all?fields=";

  useEffect(() => {
    fetch(baseUrl + urlAll + "name,capital,flags,population,region,cca3")
      .then((res) => res.json())
      .then((data) => {
        setCountries(data);
        console.log(data);
      });
  }, []);

  return (
    <ul className="countries-list">
      {countries?.map((country, i) => (
        <CountryCard country={country} key={i}/>
      ))}
    </ul>
  );
}
