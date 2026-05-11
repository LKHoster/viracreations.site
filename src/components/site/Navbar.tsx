import { NavLink, Link } from "react-router-dom";
import { useState } from "react";
import { Menu, X, User as UserIcon, Shield } from "lucide-react";
import wordmark from "@/assets/ve-wordmark.png";
import { useAuth } from "@/hooks/useAuth";

const links = [
  { to: "/", label: "Home" },
  { to: "/generator", label: "Free Logo Generator" },
  { to: "/examples", label: "Examples" },
  { to: "/services", label: "Service Center" },
  { to: "/feedback", label: "Feedback" },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { user, isAdmin } = useAuth();
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-background/70 border-b border-gold">
      <div className="container flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2">
          <img src={wordmark} alt="Vira Editz" className="h-8 w-auto opacity-90" />
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `relative px-4 py-2 text-sm font-medium tracking-wide transition-colors ${
                  isActive ? "text-primary" : "text-foreground/80 hover:text-primary"
                } after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-px after:bg-gold-gradient after:transition-opacity ${
                  ""
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          {isAdmin && (
            <NavLink to="/admin" className="px-3 py-2 text-sm text-primary inline-flex items-center gap-1"><Shield className="w-4 h-4" />Admin</NavLink>
          )}
          <NavLink to={user ? "/account" : "/auth"} className="ml-2 px-4 py-2 text-sm border border-gold rounded-full text-primary hover:bg-gold-gradient hover:text-primary-foreground transition inline-flex items-center gap-1">
            <UserIcon className="w-4 h-4" />{user ? "Account" : "Login"}
          </NavLink>
        </nav>
        <button className="md:hidden text-primary" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-gold bg-background/95">
          <nav className="container py-3 flex flex-col gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm ${isActive ? "text-primary bg-secondary" : "text-foreground/80"}`
                }
              >
                {l.label}
              </NavLink>
            ))}
            {isAdmin && <NavLink to="/admin" onClick={() => setOpen(false)} className="px-3 py-2 text-sm text-primary">Admin</NavLink>}
            <NavLink to={user ? "/account" : "/auth"} onClick={() => setOpen(false)} className="px-3 py-2 text-sm text-primary">{user ? "Account" : "Login / Register"}</NavLink>
          </nav>
        </div>
      )}
    </header>
  );
};
