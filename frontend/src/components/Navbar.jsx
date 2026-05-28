import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { MEDIA } from "@/lib/constants";

const links = [
  { label: "Mission", id: "mission" },
  { label: "How It Works", id: "how-it-works" },
  { label: "Products", id: "products" },
  { label: "Who It's For", id: "customers" },
  { label: "Founders", id: "founders" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      data-testid="navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        scrolled
          ? "bg-white/95 backdrop-blur border-b-2 border-black"
          : "bg-white border-b border-black"
      }`}
    >
      <div className="hazard-stripes-thin h-2 w-full" />
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        <button
          onClick={() => scrollTo("top")}
          data-testid="logo-home"
          className="flex items-center gap-3"
        >
          <img
            src={MEDIA.logo}
            alt="RipDrone"
            className="h-12 w-auto object-contain"
          />
        </button>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <button
              key={l.id}
              data-testid={`nav-${l.id}`}
              onClick={() => scrollTo(l.id)}
              className="font-mono text-xs tracking-[0.18em] uppercase font-bold hover:text-rd-teal transition-colors"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <button
            data-testid="nav-waitlist-btn"
            onClick={() => scrollTo("waitlist")}
            className="px-4 py-2 border-2 border-black bg-white font-mono text-xs font-bold uppercase tracking-wider brutal-shadow-sm"
          >
            Join Waitlist
          </button>
          <button
            data-testid="nav-investor-btn"
            onClick={() => scrollTo("investors")}
            className="px-4 py-2 border-2 border-black bg-rd-yellow font-mono text-xs font-bold uppercase tracking-wider brutal-shadow-sm"
          >
            Investors
          </button>
        </div>

        <button
          data-testid="mobile-menu-toggle"
          className="lg:hidden p-2 border-2 border-black"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t-2 border-black bg-white px-6 py-4 space-y-3">
          {links.map((l) => (
            <button
              key={l.id}
              data-testid={`nav-mobile-${l.id}`}
              onClick={() => scrollTo(l.id)}
              className="block w-full text-left font-mono text-xs uppercase tracking-wider font-bold py-2"
            >
              {l.label}
            </button>
          ))}
          <button
            data-testid="nav-mobile-waitlist"
            onClick={() => scrollTo("waitlist")}
            className="w-full px-4 py-3 border-2 border-black bg-white font-mono text-xs font-bold uppercase tracking-wider"
          >
            Join Waitlist
          </button>
          <button
            data-testid="nav-mobile-investor"
            onClick={() => scrollTo("investors")}
            className="w-full px-4 py-3 border-2 border-black bg-rd-yellow font-mono text-xs font-bold uppercase tracking-wider"
          >
            Investors
          </button>
        </div>
      )}
    </header>
  );
}
