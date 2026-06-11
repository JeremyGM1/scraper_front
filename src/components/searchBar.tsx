import { useState } from "react";
import Button from "@mui/material/Button";
import SearchIcon from "@mui/icons-material/Search";
import TextField from "@mui/material/TextField";
import "./searchBar.css";

interface props {
  onSearch: (refId: string) => void;
}

function SearchBar({ onSearch }: props) {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    if (query.trim()) onSearch(query);
  };

  return(
    <div className="search-bar">
      <TextField
        fullWidth        
        label="Buscar"
        variant="outlined"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
      />
      <Button        
        startIcon={<SearchIcon />}
        onClick={handleSearch}
      />
    </div>
  );
}

export default SearchBar;