import { useState, useCallback } from 'react';

export function useOptimistic(initialState) {
  const [state, setState] = useState({
    data: Array.isArray(initialState) ? initialState : [],
    pending: false,
    error: null,
  });

  const execute = useCallback(async (asyncOperation, optimisticUpdate) => {
    try {
      // Оптимистичное обновление
      setState(prev => ({
        ...prev,
        pending: true,
        error: null,
        data: optimisticUpdate(prev.data),
      }));

      // Асинхронная операция
      const result = await asyncOperation();
      
      // Подтверждение успешного обновления
      setState(prev => ({
        ...prev,
        pending: false,
        data: Array.isArray(result) ? result : prev.data,
      }));

      return result;
    } catch (error) {
      // Откат изменений при ошибке
      setState(prev => ({
        ...prev,
        pending: false,
        error,
        data: prev.data, // Не сбрасываем данные, а оставляем предыдущие
      }));
      throw error;
    }
  }, []);

  return [state.data, state.pending, state.error, execute];
}