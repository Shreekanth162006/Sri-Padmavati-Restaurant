import React, { useEffect, useState } from 'react';
import { Star, CheckCircle2, Sparkles, MessageSquare, ExternalLink, RefreshCw } from 'lucide-react';
import { GOOGLE_PLACE_URL } from '../data/location';
import { fetchGoogleReviews, isGoogleReviewsEnabled } from '../utils/googleReviews';

function Stars({ rating }) {
  const filled = Math.max(0, Math.min(5, Math.round(Number(rating) || 0)));
  return (
    <div className="flex items-center text-[#c69b52] gap-1" aria-label={`${rating || 0} out of 5 stars`}>
      {[...Array(5)].map((_, i) => (
        <Star key={i} className={`w-4 h-4 ${i < filled ? 'fill-current' : 'opacity-30'}`} />
      ))}
    </div>
  );
}

export default function Reviews() {
  const [result, setResult] = useState({
    configured: isGoogleReviewsEnabled(),
    rating: null,
    total: null,
    reviews: [],
    error: null,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    fetchGoogleReviews({ signal: controller.signal }).then((data) => {
      if (controller.signal.aborted) return;
      setResult(data);
      setLoading(false);
    });
    return () => controller.abort();
  }, []);

  const hasReviews = result.reviews.length > 0;

  return (
    <div className="space-y-12 sm:space-y-16 pb-20 pt-6">
      {/* Header */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-4">
        <div className="eyebrow">
          <Sparkles className="w-3.5 h-3.5" />
          <span>REAL VOICES FROM GOOGLE</span>
        </div>

        <h1 className="spr-heading">
          Warm words from <em>our guests.</em>
        </h1>

        <p className="text-xs sm:text-sm text-[#686a63] max-w-xl mx-auto">
          These reviews come straight from Google Maps for Sri Padmavati Restaurant. Every rating
          and comment below was written by a real visitor.
        </p>
      </section>

      {/* Ratings Summary Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-spr-gold/40 shadow-royal grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4 text-center md:border-r md:border-stone-200 md:pr-6 space-y-2">
            <span className="font-royal text-5xl sm:text-6xl font-extrabold text-stone-900">
              {result.rating ? result.rating.toFixed(1) : '—'}
            </span>
            <div className="flex items-center justify-center">
              {result.rating ? (
                <Stars rating={result.rating} />
              ) : (
                <p className="text-xs text-stone-400">Rating available on Google</p>
              )}
            </div>
            <p className="text-xs text-stone-500 font-medium">
              {result.total
                ? `Based on ${result.total.toLocaleString()} Google Reviews`
                : 'Live from Google Maps'}
            </p>

            <div className="pt-2">
              <a
                href={GOOGLE_PLACE_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#650709] font-bold hover:underline"
              >
                <span>View on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="md:col-span-5 space-y-3 text-xs sm:text-sm text-stone-600 leading-relaxed">
            <p className="font-royal text-lg font-bold text-[#650709]">
              Verified, not written by us.
            </p>
            <p>
              We do not publish made-up testimonials on this website. The comments shown here are
              fetched from the restaurant's Google listing after a visitor leaves them.
            </p>
            <p className="flex items-start gap-2 text-[#686a63]">
              <CheckCircle2 className="w-4 h-4 mt-0.5 text-[#650709] shrink-0" />
              <span>Only Google reviewer names, ratings and dates are displayed.</span>
            </p>
          </div>

          <div className="md:col-span-3 text-center md:text-right">
            <a
              href={GOOGLE_PLACE_URL}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-6 py-3 bg-[#650709] hover:bg-[#3d0406] text-white rounded-2xl text-xs font-bold shadow-md transition-all inline-flex items-center justify-center gap-2 active-press"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Write a Google Review</span>
            </a>
            <p className="text-[10px] text-stone-400 mt-2">
              Opens Google Maps where you can post your review
            </p>
          </div>
        </div>
      </section>

      {/* Google Reviews Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="text-center py-16 text-xs text-stone-500">Loading Google reviews…</div>
        ) : hasReviews ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {result.reviews.map((rev) => (
              <article
                key={rev.id}
                className="bg-white rounded-3xl p-6 border border-stone-200 shadow-app-card flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <Stars rating={rev.rating} />
                    <span className="text-[11px] text-stone-400 whitespace-nowrap">{rev.date}</span>
                  </div>

                  <p className="text-sm text-stone-700 leading-relaxed">{rev.text}</p>
                </div>

                <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-3">
                  <a
                    href={rev.authorUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 min-w-0 hover:underline"
                  >
                    {rev.authorPhoto ? (
                      <img
                        src={rev.authorPhoto}
                        alt={rev.author}
                        className="w-9 h-9 rounded-full object-cover border border-stone-200 shrink-0"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <span className="w-9 h-9 rounded-full bg-[#f7eaea] text-[#650709] flex items-center justify-center text-sm font-bold shrink-0">
                        {rev.author.charAt(0)}
                      </span>
                    )}
                    <span className="min-w-0">
                      <span className="block text-xs font-bold text-stone-800 truncate">
                        {rev.author}
                      </span>
                      <span className="block text-[10px] text-stone-400">Google reviewer</span>
                    </span>
                  </a>

                  <a
                    href={rev.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="View this review on Google"
                    className="text-[#650709] shrink-0"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-spr-gold/40 p-8 sm:p-12 text-center space-y-4 max-w-3xl mx-auto">
            <div className="mx-auto w-12 h-12 rounded-full bg-[#f7eaea] text-[#650709] flex items-center justify-center">
              {result.error ? <RefreshCw className="w-5 h-5" /> : <MessageSquare className="w-5 h-5" />}
            </div>
            <h3 className="font-royal text-xl font-bold text-stone-900">
              {result.error ? 'Google reviews are unavailable right now' : 'Reviews live on Google Maps'}
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 max-w-lg mx-auto leading-relaxed">
              {result.error
                ? result.error
                : 'We never show invented reviews. Open the restaurant on Google Maps to read every genuine visitor review and write your own.'}
            </p>
            <a
              href={GOOGLE_PLACE_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#650709] hover:bg-[#3d0406] text-white rounded-xl text-xs font-bold transition-colors"
            >
              <span>Read Google Reviews</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
      </section>
    </div>
  );
}
