const API_URL = 'http://localhost:3000';

export async function searchProducts(refId: string) {
  const response = await fetch(`${API_URL}/search`,{
    method: 'POST',
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ref_id: refId }),
  });

  if (!response.ok) throw new Error('Failed to search products');

  return response.json();
}