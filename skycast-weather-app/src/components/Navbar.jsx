import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="topbar">
      <NavLink to="/" className="brand" aria-label="SkyCast home">
        <span className="brand-icon">☀</span>
        <span>SkyCast</span>
      </NavLink>
      <nav aria-label="Main navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
    </header>
  );
}