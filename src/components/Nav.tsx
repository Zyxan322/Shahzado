import { useEffect, useState } from "react";
import { couple, nav } from "@/content/story";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-700",
        scrolled ? "border-b border-border bg-background/90 backdrop-blur-xl" : "border-b border-transparent bg-transparent",
      )}
      style={scrolled ? { boxShadow: "var(--shadow-soft)" } : undefined}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <a href="#top" className="font-display text-xl tracking-[0.4em] text-gold-metal">
          {couple.monogram}
        </a>

        <ul className="hidden items-center gap-9 text-[0.65rem] uppercase tracking-[0.28em] text-muted-foreground lg:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="link-cinema">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden"
          style={{ color: "var(--foreground)" }}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <ul
          className="flex flex-col gap-5 border-t border-border bg-background/95 px-6 py-8 text-xs uppercase tracking-[0.28em] text-foreground/80 backdrop-blur-xl lg:hidden"
        >
          {nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="link-cinema" onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
