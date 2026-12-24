
import React from "react";
import { Search, Filter, X } from "lucide-react";

import "./SearchBar.css";

function SearchBar({
    search,
    setSearch,
    department,
    setDepartment
}) {

    const clearFilters = () => {
        setSearch("");
        setDepartment("");
    };

    return (
        <div className="employee-search-container">

            <div className="search-input-wrapper">

                <Search size={19} className="search-icon" />

                <input
                    type="text"
                    placeholder="Search by employee name..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                {search && (
                    <button
                        type="button"
                        className="search-clear-btn"
                        onClick={() => setSearch("")}
                    >
                        <X size={17} />
                    </button>
                )}

            </div>

            <div className="department-filter">

                <Filter size={18} />

                <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                >
                    <option value="">All Departments</option>
                    <option value="IT">IT</option>
                    <option value="HR">HR</option>
                    <option value="Finance">Finance</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Sales">Sales</option>
                </select>

            </div>

            {(search || department) && (
                <button
                    type="button"
                    className="clear-filter-btn"
                    onClick={clearFilters}
                >
                    Clear Filters
                </button>
            )}

        </div>
    );
}

export default SearchBar;
