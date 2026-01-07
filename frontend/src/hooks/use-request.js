import { useState, useCallback } from "react";

export const useRequest = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const request = useCallback(async (callback) => {
    setLoading(true);
    setError(null);
    try {
      const result = await callback();
      return result;
    } catch (err) {
      setError(err.message || "Произошла ошибка");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, error, request, setError };
};
