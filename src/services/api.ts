import type { IProduct } from '../types/product';

const API_URL = 'http://localhost:3000';

export type StreamResultEvent = {
  reference: string;
  scraper: string;
  status: "ok" | "error";
  data?: IProduct[];
  error?: string;
}

export type StreamCallBacks = {
  onResult: (event: StreamResultEvent) => void;
  onWarning?: (warning: { unknownScrapers: string[] }) => void;
  onDone?: () => void;
  onError?: (err: Error) => void;
};

export async function searchProducts(refId: string, scrapers: string[] = []) {
  const response = await fetch(`${API_URL}/search`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ references: refId, scrapers }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || 'Failed to search products');
  }

  return response.json();
}

export async function searchProductsStream(
  refs: string[],
  scrapers: string[] = [],
  callbacks: StreamCallBacks,
  signal?: AbortSignal
): Promise<void> {
  const response = await fetch(`${API_URL}/search/stream`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ references: refs, scrapers }),
    signal
  });

  if (!response.ok || !response.body) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || "Failed to start search stream.");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  try {
    while(true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const chunks = buffer.split("\n\n");
      buffer = chunks.pop() || "";

      for (const chunk of chunks) {
        if (!chunk.trim()) continue;

        const evenMatch = chunk.match(/^event: (.+)$/m);
        const dataMatch = chunk.match(/^data: (.+)$/m);
        if (!dataMatch) continue;

        const event = evenMatch?.[1] ?? "message";
        const data = JSON.parse(dataMatch[1]);

        if (event === "result") {
          callbacks.onResult(data as StreamResultEvent);
        }else if(event === "warning"){
          callbacks.onWarning?.(data);
        }else if(event === "done"){
          callbacks.onDone?.();
        }
      }
    }
  } catch (err) {
    if ((err as Error).name !== "AbortError") {
      callbacks.onError?.(err as Error);
    }
  }
}