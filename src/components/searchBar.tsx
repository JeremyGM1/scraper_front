import { useState } from "react";
import "./searchBar.css";
import TextField from "@mui/material/TextField";

interface props {
  onSearch: (refId: string) => void;
}

function SearchBar({ onSearch }: props) {
  const [query, setQuery] = useState("");
  return(
    <div className="search-bar">
      <TextField
        fullWidth        
        label="Buscar"
        variant="outlined"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSearch(query)}
      />
    </div>
  );
}

export default SearchBar;