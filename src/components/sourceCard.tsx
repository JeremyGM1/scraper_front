import { type IProduct } from "../types/product";
import "./sourceCard.css";
import ProductCard from "./productCard";

interface Props {
  source: string;
  products: IProduct[];
}

function SourceCard({ source, products }: Props) {
  return (
    <div className="source-card">
      <h2 className="source-card__title">{source}</h2>
      {products.length === 0 ? (
        <p className="source-card__empty">No se encontraron resultados</p>
      ) : (
        <div className="source-card__grid">
          {products.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default SourceCard;