
"use client";

import { useState } from "react";
import {
  Bug,
  Check,
  Code2,
  Gauge,
  Lightbulb,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
  AlertTriangle,
  Copy,
  ChevronDown,
  ChevronUp,
  Download,
} from "lucide-react";

import { generateReviewReport } from "@/lib/generateReport";
import { CodeReview, IssueSeverity, Language } from "@/types/review";

const severityLabels: Record<IssueSeverity, string> = {
  high: "High",
  medium: "Medium",
  low: "Low",
};

const severityColors: Record<IssueSeverity, string> = {
  high: "#ff8585",
  medium: "#f2c66d",
  low: "#70d8b0",
};

export default function ReviewPanel({
  review,
  loading,
  error,
  language,
  code,
}: {
  review: CodeReview | null;
  loading: boolean;
  error: string;
  language: Language;
  code: string;
}) {
  const [showImprovedCode, setShowImprovedCode] = useState(false);
  const [copied, setCopied] = useState(false);

  async function copyImprovedCode() {
    if (!review?.improvedCode) return;

    try {
      await navigator.clipboard.writeText(review.improvedCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  function handleExportPDF() {
    if (!review) return;

    generateReviewReport({
      language,
      code,
      review,
      createdAt: new Date().toISOString(),
    });
  }

  if (loading) {
    return (
      <section className="review-card">
        <div className="review-head">
          <div>
            <div className="review-title">
              <div className="review-icon">
                <Sparkles size={16} />
              </div>
              Your review
            </div>
            <div className="review-subtitle">
              NovaCode AI is analysing your code
            </div>
          </div>
          <span className="review-tag">ANALYSING</span>
        </div>

        <div className="review-body">
          <div className="review-intro">
            <div className="review-intro-top">
              <div className="review-orb">
                <Sparkles size={21} />
              </div>
              <div>
                <strong>Review in progress...</strong>
                <small>Usually takes a few seconds</small>
              </div>
            </div>
            <p>
              Checking your code for bugs, security risks, performance
              problems and opportunities to improve.
            </p>
          </div>

          <div className="loading-track">
            <div className="loading-bar" />
          </div>

          <div className="section-label">WHAT WE'RE CHECKING</div>
          {["Bugs and logic", "Security", "Performance", "Code quality"].map(
            (item) => (
              <div className="feature-row" key={item}>
                <div className="feature-icon">
                  <Sparkles size={14} />
                </div>
                <div>
                  <strong>{item}</strong>
                  <small>Analysing your code...</small>
                </div>
              </div>
            )
          )}
        </div>
      </section>
    );
  }

  if (review) {
    return (
      <section className="review-card">
        <div className="review-head">
          <div>
            <div className="review-title">
              <div className="review-icon">
                <Sparkles size={16} />
              </div>
              Review results
            </div>
            <div className="review-subtitle">
              Your code analysis is complete
            </div>
          </div>
          <span className="review-tag">COMPLETED</span>
        </div>

        <div className="review-body results-body">
          <div className="score-card">
            <div>
              <span className="score-caption">CODE QUALITY SCORE</span>
              <div className="score-number">
                {Math.max(0, Math.min(100, review.score))}
                <small>/100</small>
              </div>
              <p>{review.summary}</p>
            </div>
            <div
              className="score-ring"
              style={{
                background: `conic-gradient(#69d9e7 ${Math.max(
                  0,
                  Math.min(100, review.score)
                )}%, rgba(130,150,175,.14) 0)`,
              }}
            >
              <div className="score-ring-inner">
                <Code2 size={23} />
              </div>
            </div>
          </div>

          <div className="result-counts">
            <div>
              <strong>{review.issues.length}</strong>
              <small>Issues found</small>
            </div>
            <div>
              <strong>{review.strengths.length}</strong>
              <small>Strengths</small>
            </div>
            <div>
              <strong>{review.complexity.time}</strong>
              <small>Time complexity</small>
            </div>
          </div>

          <button
            type="button"
            className="pdf-export-button"
            onClick={handleExportPDF}
          >
            <Download size={15} />
            Export Review as PDF
          </button>

          <div className="section-label">ISSUES TO LOOK AT</div>

          {review.issues.length === 0 ? (
            <div className="empty-success">
              <Check size={17} />
              No issues were identified in this review.
            </div>
          ) : (
            <div className="issue-list">
              {review.issues.map((issue, index) => (
                <article className="issue-card" key={`${issue.title}-${index}`}>
                  <div className="issue-top">
                    <span
                      className="severity-dot"
                      style={{ background: severityColors[issue.severity] }}
                    />
                    <strong>{issue.title}</strong>
                    <span
                      className="severity-label"
                      style={{ color: severityColors[issue.severity] }}
                    >
                      {severityLabels[issue.severity] ?? "Review"}
                    </span>
                  </div>
                  <div className="issue-line">Line {issue.line || "—"}</div>
                  <p>{issue.description}</p>
                  <div className="suggestion">
                    <Lightbulb size={13} />
                    <span>{issue.suggestion}</span>
                  </div>
                </article>
              ))}
            </div>
          )}

          {review.strengths.length > 0 && (
            <>
              <div className="section-label">WHAT YOU DID WELL</div>
              <div className="strength-list">
                {review.strengths.map((strength, index) => (
                  <div className="strength-item" key={index}>
                    <Check size={14} />
                    <span>{strength}</span>
                  </div>
                ))}
              </div>
            </>
          )}

          <div className="section-label">COMPLEXITY ANALYSIS</div>
          <div className="complexity-card">
            <div>
              <small>TIME</small>
              <strong>{review.complexity.time}</strong>
            </div>
            <div>
              <small>SPACE</small>
              <strong>{review.complexity.space}</strong>
            </div>
            <p>{review.complexity.explanation}</p>
          </div>

          <div className="improved-heading">
            <div className="section-label">IMPROVED CODE</div>
            <button className="copy-button" onClick={copyImprovedCode}>
              <Copy size={12} />
              {copied ? "Copied!" : "Copy code"}
            </button>
          </div>

          <button
            className="expand-code-button"
            onClick={() => setShowImprovedCode(!showImprovedCode)}
          >
            {showImprovedCode ? "Hide improved code" : "View improved code"}
            {showImprovedCode ? (
              <ChevronUp size={14} />
            ) : (
              <ChevronDown size={14} />
            )}
          </button>

          {showImprovedCode && (
            <pre className="improved-code">
              <code>{review.improvedCode}</code>
            </pre>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="review-card">
      <div className="review-head">
        <div>
          <div className="review-title">
            <div className="review-icon">
              <Sparkles size={16} />
            </div>
            Your review
          </div>
          <div className="review-subtitle">
            Clear feedback, one step at a time
          </div>
        </div>
        <span className="review-tag">AI ASSISTANT</span>
      </div>

      <div className="review-body">
        {error && (
          <div className="review-notice">
            <AlertTriangle size={14} />
            The review couldn't be completed. Check the message beside the
            editor and try again.
          </div>
        )}

        <div className="review-intro">
          <div className="review-intro-top">
            <div className="review-orb">
              <Code2 size={21} />
            </div>
            <div>
              <strong>Let's make your code stronger</strong>
              <small>Your AI code review assistant</small>
            </div>
          </div>
          <p>
            Add your code on the left and select Review my code. I'll help you
            understand what works well and what could be improved.
          </p>
        </div>

        <div className="section-label">WHAT WE'LL CHECK</div>

        <div className="feature-list">
          {[
            {
              icon: Bug,
              title: "Bugs & logic",
              detail: "Spot mistakes before they reach production",
            },
            {
              icon: ShieldCheck,
              title: "Security",
              detail: "Find risky patterns and unsafe practices",
            },
            {
              icon: Gauge,
              title: "Performance",
              detail: "Discover ways to make code more efficient",
            },
            {
              icon: Lightbulb,
              title: "Suggestions",
              detail: "Learn cleaner approaches with examples",
            },
          ].map(({ icon: Icon, title, detail }) => (
            <div className="feature-row" key={title}>
              <div className="feature-icon">
                <Icon size={14} />
              </div>
              <div>
                <strong>{title}</strong>
                <small>{detail}</small>
              </div>
              <Check className="feature-check" size={14} />
            </div>
          ))}
        </div>

        <div className="section-label">CODE COMPLEXITY</div>
        <div className="feature-row">
          <div className="feature-icon">
            <LockKeyhole size={14} />
          </div>
          <div>
            <strong>Understand performance</strong>
            <small>Get time and space complexity estimates.</small>
          </div>
          <Gauge className="feature-check" size={14} />
        </div>
      </div>
    </section>
  );
}
