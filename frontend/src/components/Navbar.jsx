import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="nav">
      <Link className="brand" to="/">🍴 Food Finder</Link>
      
      <div className="nav-links">
        <Link to="/">Home</Link>
        {user && <Link to="/favorites">❤️ Favorites</Link>}
        {user ? (
          <>
            <span>Hello, {user.name}</span>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
