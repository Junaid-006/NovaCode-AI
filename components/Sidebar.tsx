
"use client";

import {
  Code2,
  History,
  LayoutDashboard,
  Settings2,
} from "lucide-react";

type SidebarProps = {
  activeView: "review" | "history" | "settings";
  onNavigate: (view: "review" | "history" | "settings") => void;
};

export default function Sidebar({
  activeView,
  onNavigate,
}: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">
          <Code2 size={19} strokeWidth={2.6} />
        </div>

        <div>
          <div className="brand-name">
            NovaCode <span>AI</span>
          </div>
          <div className="brand-caption">CODE REVIEW STUDIO</div>
        </div>
      </div>

      <div className="nav-label">YOUR WORKSPACE</div>

      <nav>
        <button
          type="button"
          className={`nav-item ${activeView === "review" ? "active" : ""}`}
          onClick={() => onNavigate("review")}
        >
          <LayoutDashboard size={16} />
          Code Review
        </button>

        <button
          type="button"
          className={`nav-item ${activeView === "history" ? "active" : ""}`}
          onClick={() => onNavigate("history")}
        >
          <History size={16} />
          Review History
        </button>
      </nav>

      <div className="sidebar-divider" />

      <div className="nav-label">PREFERENCES</div>

      <button
        type="button"
        className={`nav-item ${activeView === "settings" ? "active" : ""}`}
        onClick={() => onNavigate("settings")}
      >
        <Settings2 size={16} />
        Settings
      </button>

      <div className="sidebar-bottom">
        <div className="sidebar-note">
          <strong>Code can always get better.</strong>
          <p>
            Understand your code, learn from feedback, and build with confidence.
          </p>
        </div>

        <div className="sidebar-foot">
          <span />
          Your workspace is ready
        </div>
      </div>
    </aside>
  );
}
