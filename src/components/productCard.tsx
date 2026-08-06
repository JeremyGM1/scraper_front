import { Card, CardContent } from "@mui/material";
import { Field } from "./fields";
import { type IProduct } from "../types/product";
import "./productCard.css";

interface Props {
  product: IProduct;
}

function ProductCard({ product }: Props) {
  return (
    <Card sx={{ minWidth: 275 }}>
      <CardContent  sx={{ display: 'flex', flexDirection: 'column', gap: 0.5}}>        
        <Field label="Referencia" value={product.Referencia} />
        <Field label="Nombre" value={product.Nombre} />
        <Field label="Marca" value={product.Marca} />
        <Field label="Inventario" value={product.Inventario ?? 'N/A'} />
        <Field label="Precio" value={product.Precio} />        
      </CardContent>
    </Card>
  );
}

export default ProductCard;