import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'recent-searches';

// Reads the saved list. Anything broken or missing gives an empty list.
export async function loadRecent(): Promise<string[]> {
  try {
    const json = await AsyncStorage.getItem(KEY);
    if (!json) return [];
    const value: unknown = JSON.parse(json);
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

export async function saveRecent(list: string[]): Promise<void> {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    // Saving failed (e.g. storage full) – the list still works until the app is reloaded.
  }
}
