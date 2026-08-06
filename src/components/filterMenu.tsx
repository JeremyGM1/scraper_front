import { useState } from "react";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { SOURCE_LABELS } from "../constants/sourceLabels";

interface FilterMenuProps {
  filters: Record<string, boolean>;
  onFilterChange: (key: string) => void;  
}

function FilterMenu({ filters, onFilterChange }: FilterMenuProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <Button startIcon={<MoreVertIcon />} onClick={handleClick} size="small" />
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
        {Object.entries(SOURCE_LABELS).map(([key, label]) => (
          <MenuItem key={key} disableRipple>
            <FormControlLabel
              control={
                <Checkbox
                  checked={filters[key]}
                  onChange={() => onFilterChange(key)}
                  size="small"
                />
              }
              label={label}
            />
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}

export default FilterMenu;