import { Card, CardContent } from "@mui/material";
import { type IAgrocostaProduct } from "../types/agrocosta_product";
import "./productCard.css";
import Field from "./fields";
import type { IProduct } from "../types/product";

interface Props {
  product: IProduct;
}

function AgrocostaCard({ product }: Props) {
  const p = product as IAgrocostaProduct;

  return (
    <Card sx={{ minWidth: 275 }}>
      <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
        <Field label="Referencia" value={p.Referencia} />
        <Field label="Nombre" value={p.Nombre} />
        <Field label="Marca" value={p.Marca} />
        <Field label="Barranquilla" value={p.Barranquilla} />
        <Field label="Bogotá" value={p.Bogota} />
        <Field label="Precio" value={p.Precio} />
      </CardContent>
    </Card>
  );
}

export default AgrocostaCard;