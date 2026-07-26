"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, CalendarDays, ClipboardList, Home, Settings, Users } from "lucide-react";

const items = [
  { label: "Today", href: "/", icon: Home },
  { label: "Calendar", href: "/calendar", icon: CalendarDays },
  { label: "Jobs", href: "/jobs", icon: ClipboardList },
  { label: "Teams", href: "/teams", icon: Users },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
  { label: "Settings", href: "/settings", icon: Settings }
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <div>
        <div className="logoBlock">
          <span className="abitaLogo">abita</span>
          <span className="logoHebrew">אביטא<br/>מטבחים</span>
        </div>

        <nav className="mainNav">
          {items.map(({ label, href, icon: Icon }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link key={href} href={href} className={active ? "navItem active" : "navItem"}>
                <Icon size={20} strokeWidth={1.8} />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="profileCard">
        <div className="avatar">ר</div>
        <div>
          <strong>רועי כהן</strong>
          <span>מנהל מערכת</span>
        </div>
        <span className="chevron">⌄</span>
      </div>
    </aside>
  );
}
