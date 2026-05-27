import React from "react";

const SearchBox = ({ value, setSearchValue }) => (
  <div className="col col-sm-4">
    <input
      className="form-control"
      value={value}
      onChange={(e) => setSearchValue(e.target.value)}
      placeholder="Search movie"
      aria-label="Search Movies"
    />
  </div>
);

export default SearchBox;
