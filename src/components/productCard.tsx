import { Card, CardContent } from "@mui/material";
import { type IProduct } from "../types/product";
import "./productCard.css";
import { Field } from "./fields";

interface Props {
  product: IProduct;
}

function ProductCard({ product }: Props) {
  const p = product as IProduct;
  return (
    <Card sx={{ minWidth: 275 }}>
      <CardContent  sx={{ display: 'flex', flexDirection: 'column', gap: 0.5}}>        
        <Field label="Referencia" value={p.Referencia} />
        <Field label="Nombre" value={p.Nombre} />
        <Field label="Marca" value={p.Marca} />
        <Field label="Inventario" value={p.Inventario ?? 'N/A'} />
        <Field label="Precio" value={p.Precio} />
      </CardContent>
    </Card>
  );
}

export default ProductCard;