import "./FilterDropdown.scss";

import { useState } from "react";

import { filterByRegion } from "../../utils/helperFns/helperFns";

export function FilterDropdown({ countries, setFilteredArr }) {
  const [dropdownActive, setDropdownActive] = useState(false);
  const [filterTitle, setFilterTitle] = useState("");

  function filterSelect(title) {
    setFilterTitle(title);
    setDropdownActive(false);
    setFilteredArr(filterByRegion(countries, title));
  }

  return (
    <div className={dropdownActive ? "dropdown active" : "dropdown"}>
      <div
        className="filter-text"
        tabIndex="0"
        onClick={() => {
          setDropdownActive(!dropdownActive);
        }}
        onBlur={() => {
          setDropdownActive(false);
        }}
      >
        <span>{filterTitle || "Filter by Region"}</span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M9.45 3.45L6 6.9L2.55 3.45L1.5 4.5L6 9L10.5 4.5L9.45 3.45Z"
            fill="white"
          />
        </svg>
      </div>
      <ul
        className="options"
        onClick={(e) => {
          if (e.target.classList.contains("select")) {
            filterSelect(e.target.dataset.title)
          }
        }}
      >
        <li className="select" data-title="" >All</li>
        <li className="select" data-title="Africa" >Africa</li>
        <li className="select" data-title="Americas" >Americas</li>
        <li className="select" data-title="Asia" >Asia</li>
        <li className="select" data-title="Europe" >Europe</li>
        <li className="select" data-title="Oceania" >Oceania</li>
      </ul>
    </div>
  );
}
