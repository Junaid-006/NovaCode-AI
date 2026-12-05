
import { ReviewHistoryItem } from "@/types/review";

const STORAGE_KEY = "novacode-ai-review-history";

export function getReviewHistory(): ReviewHistoryItem[] {
  if (typeof window === "undefined") return [];

  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) return [];

    const parsed = JSON.parse(stored);

    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Could not load review history:", error);
    return [];
  }
}

export function saveReviewHistory(
  item: ReviewHistoryItem
): void {
  const history = getReviewHistory();

  const updatedHistory = [item, ...history].slice(0, 50);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedHistory)
  );
}

export function deleteReviewHistory(id: string): void {
  const history = getReviewHistory();

  const updatedHistory = history.filter(
    (item) => item.id !== id
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedHistory)
  );
}

export function clearReviewHistory(): void {
  localStorage.removeItem(STORAGE_KEY);
}
