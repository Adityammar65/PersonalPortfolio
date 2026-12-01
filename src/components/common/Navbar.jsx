import { Link as ScrollLink } from "react-scroll";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const menus = ["home", "about", "skills", "projects", "experience", "certificate", "footer"];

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
        <ul className="hidden items-center gap-5 lg:gap-7 md:flex">{menus.map((menu) => <li key={menu}>{renderMenu(menu)}</li>)}</ul>
        <button onClick={() => setOpen(!open)} className="rounded-lg border border-line p-2 text-ink md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && <div className="border-t border-line/70 bg-paper px-5 py-4 md:hidden">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-3">{menus.map((menu) => <li key={menu}>{renderMenu(menu)}</li>)}</ul>
      </div>}
    </nav>
  );
}
