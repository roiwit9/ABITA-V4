import type { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="appShell">
      <Sidebar />
      <div className="contentShell">
        <TopBar />
        {children}
      </div>
    </div>
  );
}
