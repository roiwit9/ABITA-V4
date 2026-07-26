"use client";

import { Bell, Search, SlidersHorizontal } from "lucide-react";

export function TopBar() {
  return (
    <header className="topBar">
      <div className="topBarSpacer" />
      <div className="topActions">
        <button className="topAction"><Search size={18} /><span>חיפוש</span></button>
        <button className="topAction notification"><Bell size={18} /><span className="badge">3</span></button>
        <button className="topAction"><SlidersHorizontal size={18} /><span>סינון</span></button>
      </div>
    </header>
  );
}
