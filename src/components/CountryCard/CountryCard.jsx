import { Link } from "react-router";

import { splitNum } from "../../utils/helperFns/helperFns";

export function CountryCard({country}) {
  return (
    <li className="country">
      <img src={country.flags.svg} alt="image" />
      <div className="card-body">
        <Link to={"/description/" + country.cca3}>{country.name.common}</Link>
        <div className="country-description">
          <h5>
            <span>Population: </span>
            <span>{splitNum(country.population)}</span>
          </h5>
          <h5>
            <span>Region: </span>
            <span>{country.region}</span>
          </h5>
          <h5>
            <span>Capital: </span>
            <span>{country.capital.join(',')}</span>
          </h5>
        </div>
      </div>
    </li>
  );
}
