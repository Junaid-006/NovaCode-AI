
"use client";

import { useState } from "react";
import {
  Settings2,
  Code2,
  ShieldCheck,
  Database,
  Trash2,
  Info,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { Language } from "@/types/review";

type Props = {
  defaultLanguage: Language;
  onDefaultLanguageChange: (language: Language) => void;
  historyCount: number;
  onClearHistory: () => void;
};

const languages: { value: Language; label: string }[] = [
  { value: "python", label: "Python" },
  { value: "javascript", label: "JavaScript" },
  { value: "java", label: "Java" },
  { value: "cpp", label: "C++" },
];

export default function SettingsPanel({
  defaultLanguage,
  onDefaultLanguageChange,
  historyCount,
  onClearHistory,
}: Props) {
  const [confirmClear, setConfirmClear] = useState(false);
  const [cleared, setCleared] = useState(false);

  function handleClearHistory() {
    onClearHistory();
    setConfirmClear(false);
    setCleared(true);
  }

  return (
    <section className="settings-page">
      <div className="settings-heading">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-mark">
              <Settings2 size={12} />
            </span>
            PERSONALIZE YOUR WORKSPACE
          </div>

          <h1>
            Application <span>Settings.</span>
          </h1>

          <p className="welcome-copy">
            Manage your preferences and keep your coding workspace organized.
          </p>
        </div>
      </div>

      <div className="settings-sections">
        <section className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-icon">
              <Code2 size={18} />
            </div>
            <div>
              <h2>Editor Preferences</h2>
              <p>Choose how you want to start your code reviews.</p>
            </div>
          </div>

          <div className="settings-option">
            <div>
              <strong>Default programming language</strong>
              <p>
                This language will be selected when you start a new workspace.
              </p>
            </div>

            <select
              className="settings-select"
              value={defaultLanguage}
              onChange={(event) =>
                onDefaultLanguageChange(event.target.value as Language)
              }
            >
              {languages.map((language) => (
                <option key={language.value} value={language.value}>
                  {language.label}
                </option>
              ))}
            </select>
          </div>

          <div className="settings-saved-note">
            <CheckCircle2 size={13} />
            Your preference is saved automatically.
          </div>
        </section>

        <section className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-icon">
              <Database size={18} />
            </div>
            <div>
              <h2>Review History</h2>
              <p>Manage the reviews saved in this browser.</p>
            </div>
          </div>

          <div className="settings-option">
            <div>
              <strong>Saved reviews</strong>
              <p>
                You currently have {historyCount} saved{" "}
                {historyCount === 1 ? "review" : "reviews"}.
              </p>
            </div>

            <span className="settings-count">{historyCount}</span>
          </div>

          <div className="settings-option settings-danger-option">
            <div>
              <strong>Clear all review history</strong>
              <p>
                Permanently delete all saved reviews from this browser.
              </p>
            </div>

            {!confirmClear ? (
              <button
                type="button"
                className="settings-danger-button"
                disabled={historyCount === 0}
                onClick={() => {
                  setConfirmClear(true);
                  setCleared(false);
                }}
              >
                <Trash2 size={14} />
                Clear history
              </button>
            ) : (
              <div className="settings-confirm-actions">
                <button
                  type="button"
                  className="settings-confirm-button"
                  onClick={handleClearHistory}
                >
                  Confirm
                </button>
                <button
                  type="button"
                  className="settings-cancel-button"
                  onClick={() => setConfirmClear(false)}
                >
                  Cancel
                </button>
              </div>
            )}
          </div>

          {cleared && (
            <div className="settings-success">
              <CheckCircle2 size={14} />
              All saved reviews have been cleared.
            </div>
          )}
        </section>

        <section className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-icon">
              <ShieldCheck size={18} />
            </div>
            <div>
              <h2>Privacy &amp; Storage</h2>
              <p>Understand how your workspace handles your data.</p>
            </div>
          </div>

          <div className="settings-info-row">
            <span>Review history storage</span>
            <strong>Browser local storage</strong>
          </div>

          <div className="settings-info-row">
            <span>API key handling</span>
            <strong>Server-side only</strong>
          </div>

          <div className="settings-info-row">
            <span>Maximum saved reviews</span>
            <strong>50 reviews</strong>
          </div>
        </section>

        <section className="settings-card about-card">
          <div className="settings-card-heading">
            <div className="settings-icon">
              <Info size={18} />
            </div>
            <div>
              <h2>About NovaCode AI</h2>
              <p>Your AI-powered code review companion.</p>
            </div>
          </div>

          <div className="about-brand">
            <div className="about-brand-mark">
              <Code2 size={23} />
            </div>
            <div>
              <strong>NovaCode AI</strong>
              <span>CODE REVIEW STUDIO</span>
            </div>
          </div>

          <p className="about-description">
            NovaCode AI helps developers identify code issues, understand
            potential improvements, evaluate complexity, and write cleaner
            code with AI-powered feedback.
          </p>

          <div className="about-tags">
            <span>Next.js</span>
            <span>TypeScript</span>
            <span>Google Gemini</span>
            <span>CodeMirror</span>
          </div>

          <div className="about-version">
            <span>Application</span>
            <strong>NovaCode AI · Version 1.0</strong>
          </div>
        </section>
      </div>
    </section>
  );
}
