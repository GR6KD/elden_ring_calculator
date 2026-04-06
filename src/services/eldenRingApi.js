export async function fetchItems() {
  const response = await fetch("https://eldenring.fanapis.com/api/items?limit=20");

  if (!response.ok) {
    throw new Error("Failed to fetch items");
  }

  const result = await response.json();
  return result.data;
}
