import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `nav-link${isActive ? " nav-link-active" : ""}`;

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <NavLink to="/" className="brand" aria-label="BacaYuk, kembali ke Home">
          <span className="brand-mark" aria-hidden="true">b.</span>
          <span>BacaYuk</span>
        </NavLink>
        <nav className="nav-links" aria-label="Navigasi utama">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/books" className={({ isActive }) =>
            `nav-link nav-cta${isActive ? " nav-link-active" : ""}`
          }>
            Daftar Buku
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>
        </nav>
      </div>
    </header>
  );
}