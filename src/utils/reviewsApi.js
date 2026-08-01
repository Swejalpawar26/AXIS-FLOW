// Client for the existing PHP + SQLite reviews API (api/reviews.php).
// Vite proxies /api to http://localhost:8000 in development (see vite.config.js).
// In production, serve the api/ + data/ folders from your PHP host and keep the
// proxy-free /api path — the useReviews hook falls back to IndexedDB on failure.

const REVIEWS_ENDPOINT = '/api/reviews.php';

async function handleResponse(response) {
  let data = null;
  try {
    data = await response.json();
  } catch {
    // Non-JSON error body — fall through to the generic error below.
  }
  if (!response.ok) {
    throw new Error(data?.message || `Request failed with status ${response.status}`);
  }
  return data;
}

// GET /api/reviews.php -> { success, reviews: [{ id, name, rating, text, created_at }] }
export async function fetchReviews() {
  const response = await fetch(REVIEWS_ENDPOINT);
  const data = await handleResponse(response);
  const reviews = (data?.reviews ?? []).map((review) => ({
    id: review.id,
    name: review.name,
    rating: Number(review.rating),
    text: review.text,
    createdAt: review.created_at,
  }));
  return reviews.slice(0, 8);
}

// POST /api/reviews.php -> { success, review: { id, name, rating, text, created_at } }
export async function submitReview({ name, rating, text }) {
  const response = await fetch(REVIEWS_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, rating, text }),
  });
  const data = await handleResponse(response);
  if (!data?.success) {
    throw new Error(data?.message || 'Failed to submit the review.');
  }
  return data.review;
}
