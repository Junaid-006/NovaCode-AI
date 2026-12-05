
"use client";

import { useState } from "react";
import {
  History,
  Trash2,
  Code2,
  CalendarDays,
  ChevronRight,
  Clock,
} from "lucide-react";
import { ReviewHistoryItem } from "@/types/review";
import { deleteReviewHistory } from "@/lib/history";

type Props = {
  items: ReviewHistoryItem[];
  onOpen: (item: ReviewHistoryItem) => void;
  onDelete: (id: string) => void;
};

export default function ReviewHistory({
  items,
  onOpen,
  onDelete,
}: Props) {
  const [deletingId, setDeletingId] = useState<string | null>(null);

  function handleDelete(id: string) {
    deleteReviewHistory(id);
    onDelete(id);
    setDeletingId(null);
  }

  function formatDate(date: string) {
    return new Date(date).toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    });
  }

  return (
    <section className="history-page">
      <div className="history-heading">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-mark">
              <History size={12} />
            </span>
            YOUR PREVIOUS WORK
          </div>
          <h1>Review <span>History.</span></h1>
          <p className="welcome-copy">
            Revisit your code reviews and keep track of your improvements.
          </p>
        </div>

        <div className="history-count">
          <strong>{items.length}</strong>
          <span>Saved reviews</span>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="history-empty">
          <div className="history-empty-icon">
            <History size={26} />
          </div>
          <h2>No reviews yet</h2>
          <p>
            Your completed code reviews will appear here.
            Start by reviewing your first piece of code.
          </p>
        </div>
      ) : (
        <div className="history-list">
          {items.map((item) => (
            <article className="history-item" key={item.id}>
              <div className="history-item-icon">
                <Code2 size={19} />
              </div>

              <div className="history-item-content">
                <div className="history-item-title">
                  <strong>
                    {item.language.toUpperCase()} Code Review
                  </strong>
                  <span className="history-score">
                    {item.review.score}/100
                  </span>
                </div>

                <p>{item.review.summary}</p>

                <div className="history-meta">
                  <span>
                    <CalendarDays size={12} />
                    {formatDate(item.createdAt)}
                  </span>
                  <span>
                    <Clock size={12} />
                    {item.review.issues.length} issues found
                  </span>
                </div>
              </div>

              <div className="history-actions">
                <button
                  type="button"
                  className="history-open"
                  onClick={() => onOpen(item)}
                  title="Open this review"
                >
                  View <ChevronRight size={14} />
                </button>

                {deletingId === item.id ? (
                  <div className="delete-confirm">
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                    >
                      Confirm
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeletingId(null)}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="history-delete"
                    onClick={() => setDeletingId(item.id)}
                    title="Delete this review"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
