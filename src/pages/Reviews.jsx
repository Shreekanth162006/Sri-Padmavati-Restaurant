import React, { useState } from 'react';
import { 
  Star, 
  CheckCircle2, 
  Sparkles, 
  MessageSquare, 
  ThumbsUp, 
  ExternalLink,
  Plus
} from 'lucide-react';
import { REVIEWS_LIST, REVIEWS_STATS } from '../data/reviewsData';

export default function Reviews() {
  const [reviews, setReviews] = useState(REVIEWS_LIST);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newReview, setNewReview] = useState({
    name: '',
    role: '',
    rating: 5,
    title: '',
    comment: '',
    dishMentioned: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const createdReview = {
      id: `user-${Date.now()}`,
      name: newReview.name,
      role: newReview.role || 'Verified Diner',
      date: 'Just now',
      rating: Number(newReview.rating),
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
      title: newReview.title,
      comment: newReview.comment,
      dishMentioned: newReview.dishMentioned || 'Sri Padmavati Special',
      verified: true,
    };

    setReviews([createdReview, ...reviews]);
    setSubmitted(true);
    setTimeout(() => {
      setShowAddModal(false);
      setSubmitted(false);
      setNewReview({
        name: '',
        role: '',
        rating: 5,
        title: '',
        comment: '',
        dishMentioned: '',
      });
    }, 1500);
  };

  return (
    <div className="space-y-12 sm:space-y-16 pb-20 pt-6">
      
      {/* Header */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-spr-sand border border-spr-gold text-xs font-semibold text-spr-green-forest uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-spr-gold-royal" />
          <span>Devotee & Traveler Voices</span>
        </div>

        <h1 className="font-royal text-3xl sm:text-5xl font-extrabold text-stone-900">
          Customer Reviews & Ratings
        </h1>

        <p className="text-xs sm:text-sm text-stone-600 max-w-xl mx-auto">
          Every review represents a pilgrim who refreshed their spirit and body with our authentic sattvic hospitality.
        </p>
      </section>

      {/* Ratings Summary Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-spr-gold/40 shadow-royal grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          <div className="md:col-span-4 text-center md:border-r md:border-stone-200 md:pr-6 space-y-2">
            <span className="font-royal text-5xl sm:text-6xl font-extrabold text-stone-900">
              {REVIEWS_STATS.averageRating}
            </span>
            <div className="flex items-center justify-center text-amber-400 gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>
            <p className="text-xs text-stone-500 font-medium">
              Based on {REVIEWS_STATS.totalReviews.toLocaleString()}+ Genuine Google Reviews
            </p>

            <div className="pt-2">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-spr-green-forest font-bold hover:underline"
              >
                <span>View on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="md:col-span-5 space-y-3">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span>Food Purity & Taste</span>
                <span>{REVIEWS_STATS.tasteRating} / 5.0</span>
              </div>
              <div className="h-2 rounded-full bg-stone-100 overflow-hidden">
                <div className="h-full bg-spr-green-forest rounded-full w-[98%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span>Hygiene & Cleanliness</span>
                <span>{REVIEWS_STATS.cleanlinessRating} / 5.0</span>
              </div>
              <div className="h-2 rounded-full bg-stone-100 overflow-hidden">
                <div className="h-full bg-spr-green-forest rounded-full w-[98%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span>Royal Hospitality & Speed</span>
                <span>{REVIEWS_STATS.serviceRating} / 5.0</span>
              </div>
              <div className="h-2 rounded-full bg-stone-100 overflow-hidden">
                <div className="h-full bg-spr-green-forest rounded-full w-[96%]" />
              </div>
            </div>
          </div>

          <div className="md:col-span-3 text-center md:text-right">
            <button
              onClick={() => setShowAddModal(true)}
              className="w-full sm:w-auto px-6 py-3 bg-spr-green-forest hover:bg-spr-green-dark text-white rounded-2xl text-xs font-bold shadow-md transition-all inline-flex items-center justify-center gap-2 active-press"
            >
              <Plus className="w-4 h-4" />
              <span>Write a Review</span>
            </button>
            <p className="text-[10px] text-stone-400 mt-2">
              Share your dining memory with pilgrims
            </p>
          </div>

        </div>
      </section>

      {/* Reviews Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-3xl p-6 border border-stone-200 shadow-app-card flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] text-stone-400">{rev.date}</span>
                </div>

                <h3 className="font-royal text-base font-bold text-stone-900">
                  "{rev.title}"
                </h3>

                <p className="text-xs text-stone-600 leading-relaxed italic">
                  "{rev.comment}"
                </p>

                {rev.dishMentioned && (
                  <div className="text-[11px] font-semibold text-spr-green-forest bg-spr-sand/40 px-2.5 py-1 rounded-xl inline-block">
                    🍛 Enjoyed: {rev.dishMentioned}
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    className="w-9 h-9 rounded-full object-cover border border-spr-sand"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-stone-800">{rev.name}</h4>
                    <p className="text-[10px] text-stone-400">{rev.role}</p>
                  </div>
                </div>

                {rev.verified && (
                  <span className="inline-flex items-center gap-1 text-[10px] text-emerald-600 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verified</span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Write a Review Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs" onClick={() => setShowAddModal(false)} />
          <div className="relative bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-spr-gold z-10 animate-fade-in text-stone-800">
            <h3 className="font-royal text-xl font-bold mb-1">Share Your Sri Padmavati Review</h3>
            <p className="text-xs text-stone-500 mb-4">We deeply appreciate your genuine feedback.</p>

            {submitted ? (
              <div className="py-8 text-center space-y-2">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="font-royal text-lg font-bold">Nandri! Thank You</h4>
                <p className="text-xs text-stone-600">Your review has been successfully published.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh V"
                    value={newReview.name}
                    onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-200 rounded-xl focus:outline-none focus:border-spr-green-forest"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold mb-1">Location / Role</label>
                    <input
                      type="text"
                      placeholder="e.g. Chennai Pilgrim / Family"
                      value={newReview.role}
                      onChange={(e) => setNewReview({ ...newReview, role: e.target.value })}
                      className="w-full px-3 py-2 border border-stone-200 rounded-xl focus:outline-none focus:border-spr-green-forest"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold mb-1">Rating</label>
                    <select
                      value={newReview.rating}
                      onChange={(e) => setNewReview({ ...newReview, rating: e.target.value })}
                      className="w-full px-3 py-2 border border-stone-200 rounded-xl focus:outline-none focus:border-spr-green-forest"
                    >
                      <option value="5">⭐⭐⭐⭐⭐ 5 Stars (Outstanding)</option>
                      <option value="4">⭐⭐⭐⭐ 4 Stars (Very Good)</option>
                      <option value="3">⭐⭐⭐ 3 Stars (Average)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold mb-1">Review Headline *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Heavenly Ghee Podi Idli & Filter Kaapi"
                    value={newReview.title}
                    onChange={(e) => setNewReview({ ...newReview, title: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-200 rounded-xl focus:outline-none focus:border-spr-green-forest"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Your Detailed Experience *</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Tell us about the food taste, temple convenience, ambience, and staff..."
                    value={newReview.comment}
                    onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-200 rounded-xl focus:outline-none focus:border-spr-green-forest"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Dishes You Loved</label>
                  <input
                    type="text"
                    placeholder="e.g. Maharaja Thali, Ghee Roast, Elaneer Payasam"
                    value={newReview.dishMentioned}
                    onChange={(e) => setNewReview({ ...newReview, dishMentioned: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-200 rounded-xl focus:outline-none focus:border-spr-green-forest"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 text-stone-500 hover:text-stone-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-spr-green-forest text-white rounded-xl font-bold shadow-sm"
                  >
                    Submit Review
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
