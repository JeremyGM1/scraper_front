import { type AnyProduct } from "../types/product";
import AgrocostaCard from "./agrocostaCard";
import CatekomCard from "./catekomCard";
import ParteequiposCard from "./parteequiposCard";
import ProductCard from "./productCard";
import Button from "@mui/material/Button";
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import "./sourceCard.css";
import { SOURCE_LABELS } from "../constants/sourceLabels";

const cardComponents: Record<string, React.ComponentType<{ product: AnyProduct }>> = {
  agrocosta: AgrocostaCard,
  catekom: CatekomCard,
  parteequipos: ParteequiposCard,
};

interface Props {
  source: string;
  products?: AnyProduct[];
  error?: string;
  pending?: boolean;
}

function SourceCard({ source, products = [], error, pending = false }: Props) {
  const CardComponent = cardComponents[source] ?? ProductCard;
  const displayName = SOURCE_LABELS[source] ?? source;

  return (
    <div className="source-card">      
      <h2 className="source-card__title">{displayName}</h2>
      { pending ? (
        <p className="source-card__loading">Buscando...</p>
      ) : error ? (
        <p className="source-card__error">Error al buscar: { error }</p>
      ) : (products?.length ?? 0) === 0 ? (        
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