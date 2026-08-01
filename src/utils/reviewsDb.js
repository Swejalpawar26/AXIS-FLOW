// IndexedDB persistence for reviews — ported verbatim from the original
// inline <script>. Used as a fallback when the PHP API is unreachable.

const REVIEW_DB_NAME = 'axisflow-reviews-db';
const REVIEW_DB_VERSION = 1;
const REVIEW_STORE_NAME = 'reviews';

function openReviewsDatabase() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('IndexedDB is not supported in this browser.'));
      return;
    }

    const request = window.indexedDB.open(REVIEW_DB_NAME, REVIEW_DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(REVIEW_STORE_NAME)) {
        const store = db.createObjectStore(REVIEW_STORE_NAME, {
          keyPath: 'id',
          autoIncrement: true,
        });
        store.createIndex('createdAt', 'createdAt');
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function readReviewsFromDb() {
  const db = await openReviewsDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(REVIEW_STORE_NAME, 'readonly');
    const store = transaction.objectStore(REVIEW_STORE_NAME);
    const request = store.getAll();

    request.onsuccess = () => {
      const reviews = request.result || [];
      reviews.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      resolve(reviews.slice(0, 8));
    };
    request.onerror = () => reject(request.error);
  });
}

export async function writeReviewToDb(review) {
  const db = await openReviewsDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(REVIEW_STORE_NAME, 'readwrite');
    const store = transaction.objectStore(REVIEW_STORE_NAME);
    const request = store.add(review);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}
