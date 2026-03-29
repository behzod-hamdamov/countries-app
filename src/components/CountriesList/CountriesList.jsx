import "./CountriesList.scss";

import { CountryCard } from "../CountryCard/CountryCard";

export function CountriesList({countries}) {

  return (
    <ul className="countries-list">
      {countries?.map((country, i) => (
        <CountryCard country={country} key={i}/>
      ))}
    </ul>
  );
}
