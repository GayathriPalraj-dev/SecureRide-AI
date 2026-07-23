import React from "react";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    setOpen(false);
    navigate("/");
  }

  const links = (
    <>
      <NavLink to="/cars" onClick={() => setOpen(false)}>Cars</NavLink>
      {user && <NavLink to="/bookings" onClick={() => setOpen(false)}>Bookings</NavLink>}
      {user && <NavLink to="/profile" onClick={() => setOpen(false)}>Profile</NavLink>}
      {isAdmin && <NavLink to="/admin" onClick={() => setOpen(false)}>Admin</NavLink>}
    </>
  );

  return (
    <header className="site-header">
      <nav className="nav container">
        <Link className="brand" to="/">SecureRide <span>AI</span></Link>
        <button className="icon-button menu-button" onClick={() => setOpen((value) => !value)} aria-label="Menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div className="nav-links desktop-links">
          {links}
        </div>
        <div className="nav-actions desktop-links">
          {user ? (
            <button className="button ghost" onClick={handleLogout}>Logout</button>
          ) : (
            <>
              <Link className="button ghost" to="/login">Login</Link>
              <Link className="button primary" to="/register">Register</Link>
            </>
          )}
        </div>
      </nav>
      {open && (
        <div className="mobile-panel">
          <div className="mobile-links">
            {links}
            {user ? (
              <button className="button ghost" onClick={handleLogout}>Logout</button>
            ) : (
              <>
                <Link className="button ghost" to="/login" onClick={() => setOpen(false)}>Login</Link>
                <Link className="button primary" to="/register" onClick={() => setOpen(false)}>Register</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
