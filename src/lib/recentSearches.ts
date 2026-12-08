// Pure functions for the list of recent searches.
// No AsyncStorage, no React – so they can be tested with Vitest directly.

export const MAX_RECENT = 5;

function sameCity(a: string, b: string): boolean {
  return a.trim().toLowerCase() === b.trim().toLowerCase();
}

// Puts the city first, removes an older copy of it (ignoring case)
// and keeps at most MAX_RECENT cities. Returns a new array.
export function addRecent(list: string[], city: string): string[] {
  const name = city.trim();
  if (!name) return list;
  const others = list.filter((item) => !sameCity(item, name));
  return [name, ...others].slice(0, MAX_RECENT);
}

// Removes the city (ignoring case). Returns a new array.
export function removeRecent(list: string[], city: string): string[] {
  return list.filter((item) => !sameCity(item, city));
}
