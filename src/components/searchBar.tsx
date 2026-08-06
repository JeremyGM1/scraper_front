import "./searchBar.css";
import { useState, useEffect } from "react";
import SearchInput from "./searchInput";
import FilterMenu from "./filterMenu";

interface props {
  onSearch: (refId: string, scrapers?: string[]) => void;
}

const DEFAULT_FILTERS = {
  retrotrac: true,
  parteequipos: true,
  servi: true,
  agrocosta: true,
  catekom: true,
};

function SearchBar({ onSearch }: props) {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<Record<string, boolean>>(() => {
    const savedFilters = localStorage.getItem("searchBarFilters");
    return savedFilters ? JSON.parse(savedFilters) : DEFAULT_FILTERS;
  });

  useEffect(() => {
    localStorage.setItem("searchBarFilters", JSON.stringify(filters));
  }, [filters]);

  const handleSearch = () => {
    if (!query.trim()) return;

    const activeScrapers = Object.keys(filters).filter((key) => filters[key]);
    const scrapersToUse = activeScrapers.length > 0 ? activeScrapers : Object.keys(DEFAULT_FILTERS);
    onSearch(query, scrapersToUse);
  };

  const handleFilterChange = (filterKey: string) => {
    setFilters((prev) => ({
      ...prev,
      [filterKey]: !prev[filterKey],
    }));
  };

  return (
    <div className="search-bar">
      <div className="search-bar__controls">
        <SearchInput
          query={query}
          onQueryChange={setQuery}
          onSearch={handleSearch}
        />
        <FilterMenu
          filters={filters}
          onFilterChange={handleFilterChange}
        />        
      </div>
    </div>
  );
}

export default SearchBar;