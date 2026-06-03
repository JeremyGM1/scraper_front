import { useState } from 'react';
import { searchProducts } from '../services/api';
import { type IProduct } from '../types/product';

export function useProductSearch() {
  const [results, setResult] = useState<Record<string, IProduct[]>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function search(refId: string){
    setLoading(true);
    setError(null);

    try {
      const data = await searchProducts(refId);
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error al buscar el producto');
    } finally {
      setLoading(false);
    }
  }

  return { results, loading, error, search };
}