import { type AnyProduct } from "../types/product";
import AgrocostaCard from "./agrocostaCard";
import CatekomCard from "./catekomCard";
import ProductCard from "./productCard";
import Button from "@mui/material/Button";
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import "./sourceCard.css";

const cardComponents: Record<string, React.ComponentType<{ product: AnyProduct }>> = {
  agrocosta: AgrocostaCard,
  catekom: CatekomCard,
};

const sourceLabels: Record<string, string> = {
  retrotrac: "Bodega A",
  parteequipos: "Bodega B",
  agrocosta: "Bodega C",
  catekom: "Bodega D",
}

interface Props {
  source: string;
  products?: AnyProduct[];
}

function SourceCard({ source, products = [] }: Props) {
  const CardComponent = cardComponents[source] ?? ProductCard;
  const displayName = sourceLabels[source] ?? source;

  return (
    <div className="source-card">      
      <h2 className="source-card__title">{displayName}</h2>
      {products.length === 0 ? (
        <p className="source-card__empty">No se encontraron resultados</p>
      ) : (
        <div className="source-card__grid">
          {products.map((product, index) => (
            <div key={index} className="product-card-wrapper">
              <Button 
                size="small" 
                startIcon={<ContentCopyIcon />} 
                className="product-card-button"
              />
              <CardComponent product={product} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SourceCard;