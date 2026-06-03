import { Card, CardContent } from "@mui/material";
import { type IProduct } from "../types/product";
import "./productCard.css";
import Typography from '@mui/material/Typography';

interface Props {
  product: IProduct;
}

function ProductCard({ product }: Props) {

  return (
    <Card sx={{ minWidth: 275 }}>
      <CardContent>        
        <Typography className="product-card__ref">{product.Referencia}</Typography>
        <Typography className="product-card__title">{product.Nombre}</Typography>        
        <Typography className="product-card__brand">{product.Marca}</Typography>        
        <Typography className="product-card__stock">{product.Inventario}</Typography>
        <Typography className="product-card__price">{product.Precio}</Typography>        
      </CardContent>
    </Card>
  );
}

export default ProductCard;