"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: "grid" },
  { href: "/campaigns", label: "Campañas", icon: "pulse" },
  { href: "/reports", label: "Reportes", icon: "doc" },
  { href: "/mock-data", label: "Datos demo", icon: "flask" },
] as const;

function NavIcon({ name }: { name: (typeof links)[number]["icon"] }) {
  if (name === "pulse") {
    return <path d="M3 12h3l2-6 4 12 2-6h7" />;
  }
  if (name === "doc") {
    return <path d="M7 3h7l4 4v14H7zM14 3v5h5M10 12h5M10 16h5" />;
  }
  if (name === "flask") {
    return <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 15h8" />;
  }
  return <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" />;
}

export function NavLinks({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname();

  return (
    <nav className={mobile ? "flex min-w-max gap-2" : "space-y-1.5"} aria-label="Navegación principal">
      {links.map((link) => {
        const active = pathname === link.href || (link.href !== "/dashboard" && pathname.startsWith(`${link.href}/`));
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={[
              "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition",
              mobile ? "whitespace-nowrap" : "w-full",
              active
                ? mobile
                  ? "bg-[#163f35] text-white"
                  : "bg-white/12 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,.08)]"
                : mobile
                  ? "bg-white text-[#66746f]"
                  : "text-white/55 hover:bg-white/7 hover:text-white",
            ].join(" ")}
          >
            <svg className="size-[18px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <NavIcon name={link.icon} />
            </svg>
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
