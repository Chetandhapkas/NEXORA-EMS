
import React from "react";

function SearchBar({
  search,
  setSearch,
  department,
  setDepartment,
}) {
  return (
    <div className="search-toolbar">

      <div className="search-box">
        <span>⌕</span>
        <input
          type="search"
          placeholder="Search employee by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <select
        className="department-filter"
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      >
        <option value="">All Departments</option>
        <option value="IT">IT</option>
        <option value="HR">Human Resources</option>
        <option value="Finance">Finance</option>
        <option value="Marketing">Marketing</option>
        <option value="Sales">Sales</option>
        <option value="Operations">Operations</option>
      </select>

    </div>
  );
}

export default SearchBar;
