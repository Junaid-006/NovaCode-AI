
"use client";

import { useEffect, useMemo, useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import CodeEditor from "@/components/CodeEditor";
import LanguageSelector from "@/components/LanguageSelector";
import ReviewPanel from "@/components/ReviewPanel";
import ReviewHistory from "@/components/ReviewHistory";
import SettingsPanel from "@/components/SettingsPanel";
import {
  Language,
  CodeReview,
  ReviewHistoryItem,
} from "@/types/review";
import { SAMPLE_CODE } from "@/lib/samples";
import {
  getReviewHistory,
  saveReviewHistory,
  clearReviewHistory,
} from "@/lib/history";
import {
  ArrowRight,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  FileCode2,
} from "lucide-react";

type ActiveView = "review" | "history" | "settings";

const LANGUAGE_STORAGE_KEY = "novacode-ai-default-language";
const MAX_CODE_LENGTH = 20000;

const SUPPORTED_LANGUAGES: Language[] = [
  "python",
  "javascript",
  "java",
  "cpp",
];

export default function Home() {
  const [language, setLanguage] = useState<Language>("python");
  const [defaultLanguage, setDefaultLanguage] =
    useState<Language>("python");

  const [code, setCode] = useState(SAMPLE_CODE.python);
  const [review, setReview] = useState<CodeReview | null>(null);
  const [isReviewing, setIsReviewing] = useState(false);
  const [error, setError] = useState("");

  const [activeView, setActiveView] = useState<ActiveView>("review");
  const [historyItems, setHistoryItems] =
    useState<ReviewHistoryItem[]>([]);

  useEffect(() => {
    setHistoryItems(getReviewHistory());

    const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);

    if (
      savedLanguage &&
      SUPPORTED_LANGUAGES.includes(savedLanguage as Language)
    ) {
      const preferredLanguage = savedLanguage as Language;
      setDefaultLanguage(preferredLanguage);
      setLanguage(preferredLanguage);
      setCode(SAMPLE_CODE[preferredLanguage]);
    }
  }, []);

  const lineCount = useMemo(
    () => Math.max(1, code.split("\n").length),
    [code]
  );

  function changeLanguage(next: Language) {
    setLanguage(next);
    setCode(SAMPLE_CODE[next]);
    setReview(null);
    setError("");
  }

  function changeDefaultLanguage(next: Language) {
    setDefaultLanguage(next);
    setLanguage(next);
    setCode(SAMPLE_CODE[next]);
    setReview(null);
    setError("");

    localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
  }

  function resetCode() {
    setCode(SAMPLE_CODE[language]);
    setReview(null);
    setError("");
  }

  async function handleReview() {
    if (!code.trim()) {
    setError("Please enter some code before starting a review.");
    return;
  }

  if (code.length > MAX_CODE_LENGTH) {
    setError("Code exceeds the maximum limit of 20,000 characters.");
    return;
  }

  setIsReviewing(true);
    setError("");
    setReview(null);

    try {
      const response = await fetch("/api/review", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ code, language }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to review your code.");
      }

      if (!data.review) {
        throw new Error("The AI returned an invalid review.");
      }

      const newReview = data.review as CodeReview;

      const historyItem: ReviewHistoryItem = {
        id: crypto.randomUUID(),
        language,
        code,
        review: newReview,
        createdAt: new Date().toISOString(),
      };

      saveReviewHistory(historyItem);

      setHistoryItems((previous) =>
        [historyItem, ...previous].slice(0, 50)
      );

      setReview(newReview);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsReviewing(false);
    }
  }

  function openHistoryItem(item: ReviewHistoryItem) {
    setLanguage(item.language);
    setCode(item.code);
    setReview(item.review);
    setError("");
    setActiveView("review");
  }

  function handleDeleteHistory(id: string) {
    setHistoryItems((previous) =>
      previous.filter((item) => item.id !== id)
    );
  }

  function handleClearHistory() {
    clearReviewHistory();
    setHistoryItems([]);
  }

  return (
    <main className="app-shell">
      <Sidebar
        activeView={activeView}
        onNavigate={setActiveView}
      />

      <section className="main-area">
        <Header />

        <div className="workspace">
          {activeView === "history" ? (
            <ReviewHistory
              items={historyItems}
              onOpen={openHistoryItem}
              onDelete={handleDeleteHistory}
            />
          ) : activeView === "settings" ? (
            <SettingsPanel
              defaultLanguage={defaultLanguage}
              onDefaultLanguageChange={changeDefaultLanguage}
              historyCount={historyItems.length}
              onClearHistory={handleClearHistory}
            />
          ) : (
            <>
              <div className="welcome-row">
                <div>
                  <div className="eyebrow">
                    <span className="eyebrow-mark">
                      <Sparkles size={12} />
                    </span>
                    YOUR PERSONAL CODE REVIEWER
                  </div>

                  <h1>
                    Make every line <span>better.</span>
                  </h1>

                  <p className="welcome-copy">
                    Get a clear second opinion on your code. Find issues,
                    understand them, and fix them.
                  </p>
                </div>

                <div className="privacy-chip">
                  <ShieldCheck size={15} />
                  Private by design
                </div>
              </div>

              <div className="quick-guide">
                <div className="guide-step">
                  <span>01</span>
                  <div>
                    <strong>Add your code</strong>
                    <small>Paste it or start with a sample</small>
                  </div>
                </div>

                <div className="guide-line" />

                <div className="guide-step">
                  <span>02</span>
                  <div>
                    <strong>Choose a language</strong>
                    <small>Python, JavaScript, Java or C++</small>
                  </div>
                </div>

                <div className="guide-line" />

                <div className="guide-step">
                  <span>03</span>
                  <div>
                    <strong>Review &amp; improve</strong>
                    <small>Get clear, actionable feedback</small>
                  </div>
                </div>
              </div>

              <div className="workspace-grid">
                <section className="editor-card">
                  <div className="card-topline">
                    <div className="card-heading">
                      <div className="heading-icon">
                        <FileCode2 size={17} />
                      </div>

                      <div>
                        <h2>Your code</h2>
                        <p>Start with the sample or paste your own</p>
                      </div>
                    </div>

                    <button
                      className="reset-button"
                      onClick={resetCode}
                      title="Restore sample code"
                      disabled={isReviewing}
                    >
                      <RotateCcw size={14} />
                      <span>Reset</span>
                    </button>
                  </div>

                  <div className="editor-toolbar">
                    <LanguageSelector
                      value={language}
                      onChange={changeLanguage}
                    />

                    <span className="file-indicator">
                      <i />
                      {language === "javascript"
                        ? "main.js"
                        : language === "cpp"
                          ? "main.cpp"
                          : language === "python"
                            ? "main.py"
                            : "Main.java"}
                    </span>

                    <span className="toolbar-spacer" />

                    <span className="line-indicator">
                      {lineCount} lines
                    </span>
                  </div>

                  <CodeEditor
                    language={language}
                    value={code}
                    onChange={(value) => {
                      setCode(value);
                      setReview(null);
                      setError("");
                    }}
                  />

                  <div className="editor-meta">
                    <span>{code.length.toLocaleString()} characters</span>

                    <span className="ready-indicator">
                      <i />
                      {isReviewing
                        ? "Review in progress"
                        : "Ready to review"}
                    </span>
                  </div>

                  <div className="editor-bottom">
                    <div className="editor-tip">
                      <Sparkles size={14} />
                      <span>
                        We'll explain each finding in simple terms.
                      </span>
                    </div>

                    <button
                      className="primary-button"
                      disabled={!code.trim() || isReviewing}
                      onClick={handleReview}
                    >
                      <Play size={14} fill="currentColor" />
                      {isReviewing ? "Reviewing..." : "Review my code"}
                      {!isReviewing && <ArrowRight size={15} />}
                    </button>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      style={{
                        padding: "12px 16px",
                        color: "#ff9b9b",
                        fontSize: "11px",
                        borderTop: "1px solid rgba(255,120,120,.2)",
                        background: "rgba(255,90,90,.06)",
                      }}
                    >
                      {error}
                    </div>
                  )}
                </section>

                <ReviewPanel
                  review={review}
                  loading={isReviewing}
                  error={error}
                   language={language}
                   code={code}
                />
              </div>

              <footer className="page-footer">
                <span className="footer-brand">NovaCode AI</span>
                <span>
                  Helpful code reviews. Clear explanations. Better software.
                </span>
              </footer>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
