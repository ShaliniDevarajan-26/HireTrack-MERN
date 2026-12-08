import React from "react";
import "./SearchFilter.css";

const SearchFilter = () => {
  return (
    <div className="search-filter">
      <input
        type="text"
        placeholder="🔍 Search jobs..."
        className="search-input"
      />

      <select className="filter-select">
        <option>All Locations</option>
        <option>Chennai</option>
        <option>Bangalore</option>
        <option>Coimbatore</option>
        <option>Hyderabad</option>
      </select>

      <select className="filter-select">
        <option>All Types</option>
        <option>Full-Time</option>
        <option>Part-Time</option>
        <option>Internship</option>
        <option>Remote</option>
      </select>

      <button className="search-btn">Search</button>
    </div>
  );
};

export default SearchFilter;