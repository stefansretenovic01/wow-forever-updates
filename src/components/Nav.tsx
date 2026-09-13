import { cn } from "@/lib/utils";
import { NavLink, useLocation } from "react-router";

const TABS = [
  { to: "/", label: "Talents" },
  { to: "/feedback", label: "Feedback" },
];

export function Nav() {
  const { pathname } = useLocation();
  // "Talents" covers the home grid and every class route, so it can't rely on
  // NavLink's own matching — `/` would otherwise light up on `/feedback` too.
  const onFeedback = pathname.startsWith("/feedback");

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1600px] items-center gap-6 px-4 sm:px-6">
        <NavLink to="/" className="flex min-h-11 items-center text-base font-semibold tracking-tight">
          Sreti's WoW Forever Tools
        </NavLink>

        <nav aria-label="Main" className="flex items-center gap-1">
          {TABS.map((tab) => {
            const isActive = tab.to === "/feedback" ? onFeedback : !onFeedback;
            return (
              <NavLink
                key={tab.to}
                to={tab.to}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative flex min-h-11 items-center px-3 text-sm font-medium",
                  "transition-colors duration-[var(--duration-instant)]",
                  // The active tab is marked by an underline rather than a fill,
                  // so the class colour stays reserved for build state.
                  "after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:rounded-full after:transition-colors",
                  isActive ? "text-foreground after:bg-foreground" : "text-muted-foreground after:bg-transparent hover:text-foreground",
                )}
              >
                {tab.label}
              </NavLink>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
