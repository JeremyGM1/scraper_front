import Button from "@mui/material/Button";
import SearchIcon from "@mui/icons-material/Search";
import TextField from "@mui/material/TextField";

interface SearchInputProps {
  query: string;
  onQueryChange: (value: string) => void;
  onSearch: () => void;
}

function SearchInput({ query, onQueryChange, onSearch }: SearchInputProps) {
  return (
    <>
      <TextField
        fullWidth
        label={"Referencias"}
        variant="outlined"
        value={query}        
        onChange={(e) => onQueryChange(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && onSearch()}
      />
      <Button startIcon={<SearchIcon />} onClick={onSearch} />
    </>
  );
}

export default SearchInput;