import { Bell, Command } from "lucide-react";

export default function Header() {
  return (
    <header className="topbar">
      <div className="breadcrumb">Workspace <span style={{ padding: "0 8px", color: "#46536a" }}>/</span> <strong>Code Review</strong></div>
      <div className="topbar-right">
        <div className="topbar-pill"><Command size={12} /> Simple, helpful code feedback</div>
        <Bell size={16} color="#8794a8" />
        <div className="avatar" title="NovaCode AI workspace">NC</div>
      </div>
    </header>
  );
}
