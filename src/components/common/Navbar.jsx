import { Link as ScrollLink } from "react-scroll";
import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const getInitialTheme = () => {
  const saved = localStorage.getItem("theme");
  return saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(getInitialTheme);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const menus = ["home", "about", "skills", "projects", "experience", "certificate", "footer"];

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  }, [dark]);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    localStorage.setItem("theme", next ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", next ? "dark" : "light");
  };

  const handleNavigate = (section) => {
    setOpen(false);
    if (!isHome) navigate("/", { state: { scrollTo: section } });
  };

  const renderMenu = (menu) => {
    const label = menu === "footer" ? "contact" : menu;

    return isHome ? (
    <ScrollLink to={menu} smooth duration={600} offset={-80} onClick={() => setOpen(false)} className="capitalize cursor-pointer text-sm font-medium text-body transition hover:text-accent">
      {label}
    </ScrollLink>
  ) : (
    <button onClick={() => handleNavigate(menu)} className="capitalize text-sm font-medium text-body transition hover:text-accent">
      {label}
    </button>
  );
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-line/70 bg-paper/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6">
        <a href="/" className="text-lg font-bold tracking-tight text-ink">Aditya Ammar<span className="text-accent">.</span></a>
        <ul className="hidden items-center gap-5 lg:gap-7 md:flex">
          {menus.map((menu) => <li key={menu}>{renderMenu(menu)}</li>)}
          <li>
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={dark}
            >
              {dark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </li>
        </ul>
        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={dark}
          >
            {dark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button onClick={() => setOpen(!open)} className="rounded-lg border border-line p-2 text-ink" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && <div className="border-t border-line/70 bg-paper px-5 py-4 md:hidden">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-3">
          {menus.map((menu) => <li key={menu}>{renderMenu(menu)}</li>)}
          <li className="col-span-2 sm:col-span-3 flex justify-center">
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={dark}
            >
              {dark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </li>
        </ul>
      </div>}
    </nav>
  );
}
