import { Link, useRouterState } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { type ReactNode } from "react";
import { useTerm5 } from "@/lib/useTerm5";
import { navTabs } from "@/lib/navTabs";

export function AppFooter() {
  return (
    <p className="text-xs text-muted-foreground">
      Unofficial student tool. Read-only. Verify critical deadlines.
    </p>
  );
}

function tap() {
  try {
    if ("vibrate" in navigator) navigator.vibrate(10);
  } catch {
    /* haptics unsupported */
  }
}

/**
 * No top bar: pages start with their own heading, padded for notches and status bars.
 * A plain bottom bar holds the text tabs (sized by their words) plus a narrow Menu icon.
 */
export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const term5 = useTerm5();
  const tabs = navTabs(term5);
  const menuActive = pathname === "/menu";
  // Three tabs plus Menu must fit a 360px phone; tighten only on the smallest screens.
  const itemPadding = tabs.length > 2 ? "px-2 text-[13px] min-[400px]:px-3 min-[400px]:text-sm sm:px-3.5" : "px-4 text-sm";

  const itemClass = (active: boolean) =>
    `tap-target relative rounded-full font-semibold transition-colors ${
      active ? "bg-primary/12 text-primary dark:bg-primary/15" : "text-muted-foreground hover:text-foreground"
    }`;

  return (
    <div className="flex min-h-screen flex-col">
      <main
        className="mx-auto w-full max-w-3xl flex-1 pb-6"
        style={{
          // 1.5rem (was 1.25rem): keeps headings clear of the soft blur iOS adds under the status bar.
          paddingTop: "calc(env(safe-area-inset-top) + 1.5rem)",
          paddingLeft: "max(1rem, env(safe-area-inset-left))",
          paddingRight: "max(1rem, env(safe-area-inset-right))",
        }}
      >
        {children}
      </main>

      <footer
        className="mx-auto w-full max-w-3xl px-4"
        style={{ paddingBottom: "calc(max(0.75rem, calc(env(safe-area-inset-bottom) + 6px)) + 4.5rem)" }}
      >
        <AppFooter />
      </footer>

      {/* A plain bar on the bottom edge in the card colour; its bottom padding keeps the tabs
          clear of the iPhone home bar and Android gesture pill. */}
      <nav
        className="nav-frost fixed inset-x-0 bottom-0 z-20"
        style={{ paddingBottom: "max(0.75rem, calc(env(safe-area-inset-bottom) + 6px))" }}
        aria-label="Main"
      >
        <div className="flex items-center justify-center gap-0.5 px-3 pt-1.5 min-[400px]:gap-1">
          {tabs.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={tap}
                aria-current={active ? "page" : undefined}
                className={`${itemClass(active)} ${itemPadding} flex h-12 items-center`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            to="/menu"
            onClick={tap}
            aria-label="Menu"
            title="Menu"
            aria-current={menuActive ? "page" : undefined}
            className={`${itemClass(menuActive)} grid h-12 w-11 place-items-center`}
          >
            <Menu className="size-5" aria-hidden />
          </Link>
        </div>
      </nav>
    </div>
  );
}
