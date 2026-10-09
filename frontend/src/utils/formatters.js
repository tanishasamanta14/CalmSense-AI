/**
 * Formatting helpers for dates, numbers, and wellness scores.
 */

export function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(date);
}

export function formatRelativeTime(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  const now = new Date();
  const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));

  if (diffInHours < 1) return 'Just now';
  if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
  return formatDate(dateString);
}

export function getScoreLabel(score) {
  if (score >= 80) return { label: 'Optimal Serenity', color: 'text-teal-700 bg-teal-50 border-teal-200' };
  if (score >= 65) return { label: 'Moderate Calm', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' };
  if (score >= 45) return { label: 'Mild Tension', color: 'text-amber-700 bg-amber-50 border-amber-200' };
  return { label: 'Elevated Stress Cue', color: 'text-rose-700 bg-rose-50 border-rose-200' };
}
