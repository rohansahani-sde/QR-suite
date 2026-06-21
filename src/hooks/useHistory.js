import { useState, useCallback } from 'react';
import { getHistory, addHistoryItem, removeHistoryItem, clearHistory } from '../utils/localStorage';

export function useHistory() {
  const [history, setHistory] = useState(() => getHistory());

  const addItem = useCallback((item) => {
    const updated = addHistoryItem(item);
    setHistory(updated);
  }, []);

  const removeItem = useCallback((id) => {
    const updated = removeHistoryItem(id);
    setHistory(updated);
  }, []);

  const clear = useCallback(() => {
    const updated = clearHistory();
    setHistory(updated);
  }, []);

  return { history, addItem, removeItem, clear };
}
