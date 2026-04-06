import React from "react";

function SearchBar({ searchTerm, setSearchTerm }) {
  function handleChange(e) {
    let value = e.target.value;

    // sanitize input
    value = value.replace(/[^a-zA-Z0-9\s'-]/g, "");

    setSearchTerm(value);
  }

  return (
    <div className="section-box">
      <h2>Search Items</h2>
      <input
        type="text"
        placeholder="Search for an item..."
        value={searchTerm}
        onChange={handleChange}
      />
      <p className="small-text">Type an item name to filter the list.</p>
    </div>
  );
}

export default SearchBar;
