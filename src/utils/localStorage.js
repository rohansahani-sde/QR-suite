const STORAGE_KEY = 'qrsuite_history';
const MAX_ITEMS = 10;

export function getHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveHistory(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore storage errors
  }
}

export function addHistoryItem(item) {
  const history = getHistory();
  const newHistory = [item, ...history].slice(0, MAX_ITEMS);
  saveHistory(newHistory);
  return newHistory;
}

export function removeHistoryItem(id) {
  const history = getHistory().filter(h => h.id !== id);
  saveHistory(history);
  return history;
}

export function clearHistory() {
  saveHistory([]);
  return [];
}
