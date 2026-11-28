"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const items = [
  { id: "about", label: "About", href: "/#about" },
  { id: "work", label: "Work", href: "/#work" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [current, setCurrent] = useState("top");

  useEffect(() => {
    if (pathname !== "/") return;
    const ids = ["top", ...items.map((i) => i.id)];
    const spy = () => {
      const y = window.scrollY + 140;
      let cur = "top";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) cur = id;
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) cur = "contact";
      setCurrent(cur);
    };
    spy();
    window.addEventListener("scroll", spy, { passive: true });
    return () => window.removeEventListener("scroll", spy);
  }, [pathname]);

  const active = pathname === "/projects" ? "projects" : pathname === "/" ? current : "";

  return (
    <nav aria-label="Primary">
      <Link className={`hs${active === "top" ? " on" : ""}`} href="/">HS</Link>
      {items.map((i) => (
        <Link key={i.id} href={i.id === "projects" && pathname === "/projects" ? "/projects" : i.href} className={active === i.id ? "on" : ""}>
          {i.label}
        </Link>
      ))}
      <ThemeToggle />
    </nav>
  );
}
