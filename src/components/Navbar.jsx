import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { site } from "../data/site";
const links = [
  ["/", "Home"],
  ["/about", "About me"],
  ["/services", "Services"],
  ["/experience", "Experience"],
  ["/portfolio", "Portfolio"],
  ["/testimonials", "Testimonials"],
  ["/contact", "Contact"],
];
export default function Navbar() {
  const [open, set] = useState(false);
  return (
    <header className="nav">
      <Link to="/" className="logo">
        {site.name}
      </Link>
      <button
        className="menu"
        aria-label="Menu"
        aria-expanded={open}
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? "open" : ""} onClick={() => set(false)}>
        {links.map(([to, l]) => (
          <NavLink key={to} to={to}>
            {l}
          </NavLink>
        ))}
        <Link to="/booking" className="btn">
          Book a service
        </Link>
      </nav>
    </header>
  );
}
