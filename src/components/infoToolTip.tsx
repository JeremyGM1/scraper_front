import IconButton from "@mui/material/IconButton";
import InfoIcon from "@mui/icons-material/Info";
import ToolTip from "@mui/material/Tooltip";

function InfoTooltip() {
  return (
    <ToolTip
      title={
        <span>
          Bodega A = Retrotrac
          <br />
          Bodega B = Parteequipos
          <br />
          Bodega C = Servi
          <br />
          Bodega D = Agrocosta
          <br />
          Bodega E = Catekom
        </span>
      }
      placement="right"
    >
      <IconButton>
        <InfoIcon />
      </IconButton>
    </ToolTip>
  );
}

export default InfoTooltip;