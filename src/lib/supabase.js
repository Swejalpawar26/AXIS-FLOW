import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

const LOCAL_STORAGE_KEY = 'axisflow-local-reviews';

function getLocalFallbackReviews() {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const saved = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!saved) {
      return [];
    }

    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function persistLocalFallbackReviews(reviews) {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(reviews));
}

function assertSupabaseConfigured() {
  if (!supabase) {
    throw new Error('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file.');
  }
}

export async function fetchReviews() {
  if (!supabase) {
    return getLocalFallbackReviews().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 8);
  }

  const { data, error } = await supabase
    .from('reviews')
    .select('id, name, rating, text, created_at')
    .order('id', { ascending: false })
    .limit(8);

  if (error) {
    throw new Error(error.message || 'Unable to load reviews.');
  }

  return (data || []).map((review) => ({
    ...review,
    createdAt: review.created_at,
  }));
}

export async function insertReview(review) {
  if (!supabase) {
    const existing = getLocalFallbackReviews();
    const nextReview = {
      id: `local-${Date.now()}`,
      ...review,
      createdAt: new Date().toISOString(),
    };

    const nextReviews = [nextReview, ...existing].slice(0, 8);
    persistLocalFallbackReviews(nextReviews);
    return nextReview;
  }

  const { data, error } = await supabase
    .from('reviews')
    .insert([
      {
        name: review.name,
        rating: review.rating,
        text: review.text,
      },
    ])
    .select('id, name, rating, text, created_at')
    .single();

  if (error) {
    throw new Error(error.message || 'Unable to save review.');
  }

  return data;
}
