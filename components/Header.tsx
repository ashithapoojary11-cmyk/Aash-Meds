"use client";

import Link from "next/link";
import { Menu, Moon, ShoppingBag, Sparkles, Sun, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import BrandEmblem from "@/components/BrandEmblem";

type Theme = "light" | "dark" | "sunrise";
const themes: Theme[] = ["light", "dark", "sunrise"];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("light");
  const pathname = usePathname();

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("radha-medicals-theme");
    const initialTheme = themes.find((candidate) => candidate === savedTheme) ?? "light";
    setTheme(initialTheme);
    document.documentElement.dataset.theme = initialTheme;
  }, []);

  function cycleTheme() {
    const nextTheme = themes[(themes.indexOf(theme) + 1) % themes.length];
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("radha-medicals-theme", nextTheme);
    setTheme(nextTheme);
  }

  const ThemeIcon = theme === "dark" ? Moon : theme === "sunrise" ? Sparkles : Sun;

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link className="brand" href="/" aria-label="Aash Meds home">
          <BrandEmblem />
        </Link>
        <nav className={open ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          <Link href="/medicines" aria-current={pathname === "/medicines" ? "page" : undefined} onClick={() => setOpen(false)}>Medicines</Link>
          <Link href="/upload-prescription" aria-current={pathname === "/upload-prescription" ? "page" : undefined} onClick={() => setOpen(false)}>Upload prescription</Link>
          <Link href="/branches" aria-current={pathname === "/branches" ? "page" : undefined} onClick={() => setOpen(false)}>Branches</Link>
        </nav>
        <div className="nav-actions">
          <button className="icon-button theme-button" type="button" onClick={cycleTheme} aria-label={`Change theme, currently ${theme}`} title={`Theme: ${theme}`}>
            <ThemeIcon size={18} />
            <span>{theme}</span>
          </button>
          <Link className="cart-link" href="/cart" aria-label="View cart">
            <ShoppingBag size={19} />
            <span>Cart</span>
          </Link>
          <button className="menu-button" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  );
}
