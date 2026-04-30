export async function fetchSomeData(): Promise<unknown> {
  const response = await fetch('https://api.example.com/data');
  if (!response.ok) throw new Error('Request failed');
  return response.json();
}
