import { useEffect, useState } from "react";
import "./DescriptionPage.scss";

import { Link, useParams } from "react-router";
import { createCountryObj } from "../../utils/helperFns/helperFns";

export function DescriptionPage() {
  const [countryData, setCountryData] = useState(null);
  const { cca3 } = useParams();
  const baseUrl = "https://restcountries.com/v3.1/alpha/";
  const field =
    "?fields=name,currencies,borders,capital,tld,population,region,languages,subregion,flags";

  useEffect(() => {
    fetch(baseUrl + cca3 + field)
      .then((res) => res.json())
      .then((data) => {
        setCountryData(createCountryObj(data));
      });
  }, [cca3]);

  return (
    <main className="description-page">
      <div className="container">
        <Link to="/">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 640 640"
            fill="white"
          >
            <path d="M304 70.1C313.1 61.9 326.9 61.9 336 70.1L568 278.1C577.9 286.9 578.7 302.1 569.8 312C560.9 321.9 545.8 322.7 535.9 313.8L527.9 306.6L527.9 511.9C527.9 547.2 499.2 575.9 463.9 575.9L175.9 575.9C140.6 575.9 111.9 547.2 111.9 511.9L111.9 306.6L103.9 313.8C94 322.6 78.9 321.8 70 312C61.1 302.2 62 287 71.8 278.1L304 70.1zM320 120.2L160 263.7L160 512C160 520.8 167.2 528 176 528L224 528L224 424C224 384.2 256.2 352 296 352L344 352C383.8 352 416 384.2 416 424L416 528L464 528C472.8 528 480 520.8 480 512L480 263.7L320 120.3zM272 528L368 528L368 424C368 410.7 357.3 400 344 400L296 400C282.7 400 272 410.7 272 424L272 528z" />
          </svg>
        </Link>
        <div className="country">
          <img src={countryData?.flags} alt="flag" />
          <div className="description">
            <div className="about-country">
              <h3>{countryData?.name}</h3>
              <div className="more">
                <ul>
                  <li>
                    <span>Native Name: </span>
                    <span>{countryData?.nativeName} </span>
                  </li>
                  <li>
                    <span>Population: </span>
                    <span>{countryData?.population} </span>
                  </li>
                  <li>
                    <span>Region: </span>
                    <span>{countryData?.region}</span>
                  </li>
                  <li>
                    <span>Sub Region: </span>
                    <span>{countryData?.subregion}</span>
                  </li>
                  <li>
                    <span>Capital: </span>
                    <span>{countryData?.capital}</span>
                  </li>
                </ul>
                <ul>
                  <li>
                    <span>Top Level Domain: </span>
                    <span>{countryData?.tld}</span>
                  </li>
                  <li>
                    <span>Currencies: </span>
                    <span>{countryData?.currencies}</span>
                  </li>
                  <li>
                    <span>Languages: </span>
                    <span>{countryData?.languages}</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="borders">
              <span>Border Countries: </span>
              <ul>
                {countryData?.borders.map((border, i) => <li key={i}><Link to={"/description/" + border}>{border}</Link></li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
