import { useCallback, useEffect, useState } from 'react';
import { fetchReviews, submitReview } from '../utils/reviewsApi.js';
import { readReviewsFromDb, writeReviewToDb } from '../utils/reviewsDb.js';

// Hybrid reviews backend: try the PHP API first, fall back to IndexedDB.
// `backend` reports which store is active ('api' | 'local' | null).
export function useReviews() {
  const [reviews, setReviews] = useState([]);
  const [backend, setBackend] = useState(null);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    try {
      const apiReviews = await fetchReviews();
      setReviews(apiReviews);
      setBackend('api');
      setError(null);
    } catch {
      try {
        const localReviews = await readReviewsFromDb();
        setReviews(localReviews);
        setBackend('local');
        setError(null);
      } catch (loadError) {
        setError(loadError);
      }
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const addReview = useCallback(async ({ name, rating, text }) => {
    try {
      await submitReview({ name, rating, text });
      setBackend('api');
      return 'api';
    } catch {
      await writeReviewToDb({
        name,
        rating,
        text,
        createdAt: new Date().toISOString(),
      });
      setBackend('local');
      return 'local';
    }
  }, []);

  return { reviews, backend, error, refresh, addReview };
}
