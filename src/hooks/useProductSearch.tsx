import { useState } from 'react';
import { searchProducts, searchProductsStream } from '../services/api';
import { type AnyProduct } from '../types/product';

export interface searchResultEntry {
  reference: string;
  retrotrac: AnyProduct[];
  agrocostra: AnyProduct[];
  catekom: AnyProduct[];
  parteequipos: AnyProduct[];
  [source: string]: AnyProduct[] | string;
}

interface searchApiResponse {
  results: searchResultEntry[];
}

interface SourceState {
  products: AnyProduct[];
  error?: string;
}

export function useProductSearch() {
  const [results, setResult] = useState<Record<string, Record<string, AnyProduct[]>>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function search(refId: string, scrapers: string[] = []) {
    setLoading(true);
    setError(null);

    try {
      const data: searchApiResponse = await searchProducts(refId, scrapers);

      const mappedResults: Record<string, Record<string, AnyProduct[]>> = {};
      for (const entry of data.results ?? []) {
        const { reference, ...sources } = entry;
        mappedResults[reference] = sources as Record<string, AnyProduct[]>;
      }

      setResult(mappedResults);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error al buscar el producto');
    } finally {
      setLoading(false);
    }
  }

  return { results, loading, error, search };
}

export function useProductSearchStream() {
  const [results, setResults] = useState<Record<string, Record<string, SourceState>>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState<Set<string>>(new Set());

  async function search(refId: string, scrapers: string[] = []) {
    setLoading(true);
    setError(null);
    setResults({});

    const refs = refId.split(",").map((r) => r.trim()).filter(Boolean);
    setPending(new Set(refs.flatMap((r) => scrapers.map((s) => `${r}:${s}`))));

    try {
      await searchProductsStream(refs, scrapers, {
        onResult: (event) => {
          setPending((prev) => {
            const next = new Set(prev);
            next.delete(`${event.reference}:${event.scraper}`);
            return next;
          });

          setResults((prev) => ({
            ...prev,
            [event.reference]: {
              ...prev[event.reference],
              [event.scraper]: event.status === "ok"
                ? { products: event.data ?? [] }
                : { products: [], error: event.error && event.error.trim() !==  "" ? event.error : "Unknown error"},
            },
          }));

          if (event.status === "error") {
            console.warn(`${event.scraper} failed for ${event.reference}:`, event.error);
          }
        },
        onWarning: (w) => {
          console.warn("Unknown scraper requested:", w.unknownScrapers);
        },
        onDone: () => setLoading(false),
        onError: (e) => {
          setError(e.message || "Error al buscar el producto");
          setLoading(false);
        },
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error al buscar el producto.");
      setLoading(false);
    }
  }

  return { results, loading, error, pending, search };
}