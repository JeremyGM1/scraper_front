import { type AnyProduct } from "../types/product";
import AgrocostaCard from "./agrocostaCard";
import CatekomCard from "./catekomCard";
import ProductCard from "./productCard";
import "./sourceCard.css";

const cardComponents: Record<string, React.ComponentType<{ product: AnyProduct }>> = {
  agrocosta: AgrocostaCard,
  catekom: CatekomCard,
};

interface Props {
  source: string;
  products: AnyProduct[];
}

function SourceCard({ source, products }: Props) {
  const CardComponent = cardComponents[source] ?? ProductCard;

  return (
    <div className="source-card">
      <h2 className="source-card__title">{source}</h2>
      {products.length === 0 ? (
        <p className="source-card__empty">No se encontraron resultados</p>
      ) : (
        <div className="source-card__grid">
          {products.map((product, index) => (
            <CardComponent key={index} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default SourceCard;