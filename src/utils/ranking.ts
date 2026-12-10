import type { Cafe, TrendMetrics } from '../types/cafe'

const RATING_CONFIDENCE_REVIEWS = 80
const GLOBAL_MEAN_RATING = 4.25

export function getWeightedRating(cafe: Pick<Cafe, 'rating' | 'reviewCount'>): number {
  const weight = cafe.reviewCount / (cafe.reviewCount + RATING_CONFIDENCE_REVIEWS)
  return weight * cafe.rating + (1 - weight) * GLOBAL_MEAN_RATING
}

export function getTrendScore(metrics: TrendMetrics): number {
  return metrics.views * 0.15 + metrics.saves * 1.8 + metrics.growthPercent * 3.2
}

export function getCafeTrendScore(cafe: Cafe, period: '7d' | '30d'): number {
  return getTrendScore(period === '7d' ? cafe.trend7d : cafe.trend30d)
}
