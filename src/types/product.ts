import type { ICatekomProduct } from "./catekom_product";
import type { IAgrocostaProduct } from "./agrocosta_product";
import type { IParteequiposProduct } from "./parteequipos_product";

export interface IProduct {
  Referencia: string;
  Nombre: string;
  Marca: string;
  Precio: string;
  Inventario?: number;
}

export type AnyProduct = IProduct | IAgrocostaProduct | ICatekomProduct | IParteequiposProduct;