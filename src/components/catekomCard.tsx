import { Card, CardContent } from "@mui/material";
import type { ICatekomProduct } from "../types/catekom_product";
import "./productCard.css";
import type { IProduct } from "../types/product";
import { Field } from "./fields";

interface Props {
  product: IProduct;
}

function CatekomCard({ product }: Props) {
  const p = product as ICatekomProduct;

  return (
    <Card sx={{ minWidth: 275 }}>
      <CardContent  sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
        <Field label="Referencia" value={p.Referencia} />
        <Field label="Nombre" value={p.Nombre} />
        <Field label="Marca" value={p.Marca} />
        <Field label="Bodega" value={p.Bodega} />
        <Field label="Precio" value={p.Precio} />
      </CardContent>
    </Card>
  );
}

export default CatekomCard;