import { Card, CardContent } from "@mui/material";
import type { IParteequiposProduct } from "../types/parteequipos_product";
import type { IProduct } from "../types/product";
import { Field } from "./fields";
import "./productCard.css";

interface Props {
  product: IProduct;
}

function ParteequiposCard({ product }: Props) {
  const p = product as IParteequiposProduct;

  return (
    <Card sx={{ minWidth: 275 }}>
      <CardContent sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
        <Field label="Referencia" value={p.Referencia} />
        <Field label="Nombre" value={p.Nombre} />
        <Field label="Marca" value={p.Marca} />
        <Field label="Inventario" value={p.Inventario ?? 'N/A'} />
        <Field label="Monterrey" value={p.Monterrey ?? "N/A"} />
        <Field label="Precio" value={p.Precio} />
      </CardContent>
    </Card>
  );
}

export default ParteequiposCard;