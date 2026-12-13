"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { ChevronDown, Menu, Moon, Share2, Globe, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "@/components/layout/logo";
import { Badge } from "@/components/ui/badge";
import { NAV_ITEMS, SITE, type NavItem } from "@/lib/constants";
import { NVENTURELAB } from "@/lib/nventurelab";
import { cn } from "@/lib/utils";

const FOOTER_COMPANY_LINKS = [
  { label: "About", href: "/about" },
  { label: "Our Approach", href: "/approach" },
  { label: "Our Team", href: "/team" },
  { label: "Partnerships", href: "/partnerships" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
] as const;

const FOOTER_EXPERTISE_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Products & Ventures", href: "/products" },
  { label: NVENTURELAB.name, href: `/products#${NVENTURELAB.id}` },
  { label: "Insights", href: "/insights" },
] as const;

/** Routes that open with a navy hero, where the header starts transparent with light text. */
const DARK_HERO_PATHS = new Set<string>([
  ...NAV_ITEMS.map((item) => item.href),
  "/careers/apply",
  "/case-studies",
]);

const SCROLL_THRESHOLD = 20;

function subscribeToScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

function useScrolledPastThreshold() {
  return useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > SCROLL_THRESHOLD,
    () => false
  );
}

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const scrolled = useScrolledPastThreshold();
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const mobileOpen = mobileMenuPath === pathname;
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { resolvedTheme, setTheme } = useTheme();

  const overHero = !scrolled && !mobileOpen && DARK_HERO_PATHS.has(pathname);
  const closeMobileMenu = () => setMobileMenuPath(null);
  const toggleTheme = () => setTheme(resolvedTheme === "dark" ? "light" : "dark");

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        overHero ? "bg-transparent" : "glass border-b border-border/50 shadow-sm"
      )}
      onKeyDown={(event) => {
        if (event.key === "Escape" && mobileOpen) {
          closeMobileMenu();
          menuButtonRef.current?.focus();
        }
      }}
    >
      <div className="px-6 md:px-8 lg:px-12">
        <div className="container-nzo flex h-16 items-center justify-between gap-3 md:h-20">
          <Logo
            priority
            showName
            nameClassName={cn(overHero ? "text-white" : "text-foreground")}
          />

          <nav className="hidden xl:block" aria-label="Main">
            <ul className="flex items-center">
              {NAV_ITEMS.map((item) =>
                item.children ? (
                  <DesktopNavDropdown
                    key={item.href}
                    item={item}
                    pathname={pathname}
                    overHero={overHero}
                  />
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className={desktopLinkClass(isActivePath(pathname, item.href), overHero)}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className={cn(
                "hidden h-10 w-10 items-center justify-center rounded-lg transition-colors sm:inline-flex",
                overHero ? "text-white hover:bg-white/10" : "text-foreground hover:bg-muted"
              )}
            >
              <Moon className="h-4 w-4 dark:hidden" />
              <Sun className="hidden h-4 w-4 dark:block" />
            </button>

            <Link
              href="/contact"
              className="hidden h-9 items-center whitespace-nowrap rounded-md bg-accent px-4 text-xs font-medium text-accent-foreground shadow-sm transition-all hover:bg-accent/90 md:inline-flex xl:px-3 2xl:px-4"
            >
              Book Consultation
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded-lg transition-colors xl:hidden",
                overHero ? "text-white hover:bg-white/10" : "text-foreground hover:bg-muted"
              )}
              onClick={() => setMobileMenuPath(mobileOpen ? null : pathname)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-border bg-background md:max-h-[calc(100dvh-5rem)] xl:hidden"
          >
            <nav className="container-nzo px-6 py-4 md:px-8" aria-label="Mobile">
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <MobileNavItem
                    key={item.href}
                    item={item}
                    pathname={pathname}
                    onNavigate={closeMobileMenu}
                  />
                ))}
              </ul>

              <div className="mt-2 flex items-center gap-2 border-t border-border pt-4">
                <button
                  type="button"
                  className="h-9 rounded-md border border-border px-4 text-xs font-medium transition-colors hover:bg-muted"
                  onClick={toggleTheme}
                >
                  <span className="dark:hidden">Dark Mode</span>
                  <span className="hidden dark:inline">Light Mode</span>
                </button>
                <Link
                  href="/contact"
                  onClick={closeMobileMenu}
                  className="flex h-9 flex-1 items-center justify-center rounded-md bg-accent px-4 text-xs font-medium text-accent-foreground shadow-sm transition-all hover:bg-accent/90"
                >
                  Book Consultation
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function desktopLinkClass(active: boolean, overHero: boolean) {
  return cn(
    "inline-flex items-center whitespace-nowrap rounded-lg px-2 py-2 text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring 2xl:text-sm",
    overHero
      ? active
        ? "bg-white/10 font-medium text-white"
        : "text-white/75 hover:bg-white/10 hover:text-white"
      : active
        ? "bg-muted font-medium text-foreground"
        : "text-muted-foreground hover:bg-muted hover:text-foreground"
  );
}

function DesktopNavDropdown({
  item,
  pathname,
  overHero,
}: {
  item: NavItem;
  pathname: string;
  overHero: boolean;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLLIElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const active = isActivePath(pathname, item.href);

  useEffect(() => {
    if (!open) return;
    const closeOnOutsidePress = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutsidePress);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePress);
  }, [open]);

  return (
    <li
      ref={containerRef}
      className="relative"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setOpen(false);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setOpen(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.stopPropagation();
          setOpen(false);
          toggleRef.current?.focus();
        }
      }}
    >
      <div className="flex items-center">
        <Link
          href={item.href}
          aria-current={pathname === item.href ? "page" : undefined}
          className={cn(desktopLinkClass(active, overHero), "pr-1")}
          onClick={() => setOpen(false)}
        >
          {item.label}
        </Link>
        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={`${item.label} pages`}
          onClick={() => setOpen((value) => !value)}
          className={cn(
            "inline-flex h-8 w-5 items-center justify-center rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            overHero
              ? "text-white/75 hover:bg-white/10 hover:text-white"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          )}
        >
          <ChevronDown
            className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")}
          />
        </button>
      </div>

      <div id={menuId} hidden={!open} className="absolute left-0 top-full z-50 pt-2">
        <ul className="min-w-64 rounded-xl border border-border bg-background p-2 shadow-lg">
          {item.children?.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:bg-muted focus-visible:text-foreground focus-visible:outline-none"
              >
                <span>{child.label}</span>
                {child.badge && <Badge variant="accent">{child.badge}</Badge>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

function MobileNavItem({
  item,
  pathname,
  onNavigate,
}: {
  item: NavItem;
  pathname: string;
  onNavigate: () => void;
}) {
  const active = isActivePath(pathname, item.href);
  const [expanded, setExpanded] = useState(active);
  const submenuId = useId();

  const linkClass = cn(
    "flex-1 rounded-lg px-4 py-3 text-sm transition-colors hover:bg-muted",
    active ? "bg-muted font-medium text-foreground" : "text-muted-foreground"
  );

  if (!item.children) {
    return (
      <li>
        <Link
          href={item.href}
          aria-current={pathname === item.href ? "page" : undefined}
          onClick={onNavigate}
          className={cn(linkClass, "block")}
        >
          {item.label}
        </Link>
      </li>
    );
  }

  return (
    <li>
      <div className="flex items-center gap-1">
        <Link
          href={item.href}
          aria-current={pathname === item.href ? "page" : undefined}
          onClick={onNavigate}
          className={linkClass}
        >
          {item.label}
        </Link>
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={submenuId}
          aria-label={`${item.label} pages`}
          onClick={() => setExpanded((value) => !value)}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <ChevronDown
            className={cn("h-4 w-4 transition-transform", expanded && "rotate-180")}
          />
        </button>
      </div>
      <ul id={submenuId} hidden={!expanded} className="my-1 ml-4 border-l border-border pl-2">
        {item.children.map((child) => (
          <li key={child.href}>
            <Link
              href={child.href}
              onClick={onNavigate}
              className="flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {child.label}
              {child.badge && <Badge variant="accent">{child.badge}</Badge>}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-navy text-white dark:bg-navy-light">
      <div className="section-padding container-nzo">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo showName nameClassName="text-white" />
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              {SITE.tagline}
            </p>
          </div>

          <FooterLinkGroup title="Company" links={FOOTER_COMPANY_LINKS} />
          <FooterLinkGroup title="Expertise" links={FOOTER_EXPERTISE_LINKS} />

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/50">
              Connect
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li>
                <a href={`mailto:${SITE.email}`} className="hover:text-white">
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                  className="hover:text-white"
                >
                  {SITE.phone}
                </a>
              </li>
              <li>{SITE.address}</li>
              <li className="flex gap-4 pt-2">
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white"
                  aria-label="LinkedIn"
                >
                  <Share2 className="h-4 w-4" />
                  LinkedIn
                </a>
                <a
                  href={SITE.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white"
                  aria-label="Facebook"
                >
                  <Globe className="h-4 w-4" />
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p className="text-xs text-white/50">
            Technology Consulting & Venture Building
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterLinkGroup({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-wider text-white/50">
        {title}
      </h3>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-white/70 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
