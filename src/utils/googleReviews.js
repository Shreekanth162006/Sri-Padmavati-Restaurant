import { GOOGLE_PLACE_URL } from '../data/location';

// Live Google reviews are loaded with the Places API (New). Set the key in
// `.env` as VITE_GOOGLE_PLACES_API_KEY. Never hard-code a key in the source.
// Restrict the key to this website's HTTP referrers in Google Cloud Console.
const API_KEY =
  import.meta.env.VITE_GOOGLE_PLACES_API_KEY || import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
const PLACE_ID = import.meta.env.VITE_GOOGLE_PLACE_ID || '';

const TEXT_QUERY =
  'Sri Padmavati Restaurant, Ground Floor, @SREYA PALACE, 21/16, 4th Street, Gandhinagar, Tiruvannamalai - 606601';

export function isGoogleReviewsEnabled() {
  return Boolean(API_KEY);
}

function formatDate(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  const days = Math.max(0, Math.floor((Date.now() - date.getTime()) / 86_400_000));
  if (days === 0) return 'Today';
  if (days === 1) return '1 day ago';
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} month${months === 1 ? '' : 's'} ago`;
  const years = Math.floor(days / 365);
  return `${years} year${years === 1 ? '' : 's'} ago`;
}

/**
 * Fetches real reviews from Google for Sri Padmavati Restaurant.
 * Returns an empty list (never fabricated reviews) when no key is configured
 * or when Google cannot be reached.
 */
export async function fetchGoogleReviews({ signal } = {}) {
  if (!API_KEY) {
    return { configured: false, rating: null, total: null, reviews: [], error: null };
  }

  try {
    const headers = { 'Content-Type': 'application/json', 'X-Goog-Api-Key': API_KEY };
    let placeId = PLACE_ID;

    // Search only resolves the exact place ID; reviews are available from Place Details.
    if (!placeId) {
      const search = await fetch('https://places.googleapis.com/v1/places:searchText', {
        method: 'POST',
        headers: {
          ...headers,
          'X-Goog-FieldMask': 'places.id,places.displayName',
        },
        body: JSON.stringify({ textQuery: TEXT_QUERY, maxResultCount: 1 }),
        signal,
      });
      if (!search.ok) throw new Error(`Google Places search returned ${search.status}`);
      const data = await search.json();
      placeId = (data.places || [])[0]?.id;
    }

    if (!placeId) throw new Error('Google could not find this restaurant.');

    const detailResponse = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
      {
        headers: {
          ...headers,
          'X-Goog-FieldMask': 'id,displayName,rating,userRatingCount,reviews',
        },
        signal,
      },
    );
    if (!detailResponse.ok) throw new Error(`Google Places returned ${detailResponse.status}`);
    const place = await detailResponse.json();
    if (!place) throw new Error('Google could not load this restaurant.');

    const reviews = (place.reviews || []).map((review, index) => ({
      id: review.name || `google-${index}`,
      author: review.authorAttribution?.displayName || 'Google reviewer',
      authorUrl: review.authorAttribution?.uri || GOOGLE_PLACE_URL,
      authorPhoto: review.authorAttribution?.photoUri || null,
      rating: Number(review.rating) || 0,
      text: review.text?.text || '',
      date: formatDate(review.publishTime),
      sourceUrl: GOOGLE_PLACE_URL,
    }));

    return {
      configured: true,
      rating: Number(place.rating) || null,
      total: Number(place.userRatingCount) || null,
      reviews,
      error: null,
    };
  } catch (error) {
    return {
      configured: true,
      rating: null,
      total: null,
      reviews: [],
      error: error?.message || 'Could not load reviews from Google.',
    };
  }
}
