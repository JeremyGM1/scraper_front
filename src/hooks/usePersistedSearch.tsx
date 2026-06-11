const STORAGE_KEY = "lastSearch";
const MAX_HISTORY = 5;
const EXPIRY_TIME = 1;

function usePersistedSearch() {
  const load= (): string[] => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    if (!parsed) return [];

    const { history, saveAt }: { history: string[]; saveAt: number } = parsed;
    const ageInHours = (Date.now() - saveAt) / (1000 * 60 * 60);
    if (ageInHours > EXPIRY_TIME) {
      localStorage.removeItem(STORAGE_KEY);
      return[];
    }
    return history ?? [];
  };

  const save = (query: string) => {
    const previous = load() ?? [];
    const updated = [query, ...previous.filter(q => q !== query)].slice(0, MAX_HISTORY);
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ history: updated, saveAt: Date.now() }));
  };

  const clear = () => localStorage.removeItem(STORAGE_KEY);

  return { load, save, clear };
}

export default usePersistedSearch;