import React from "react";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <a className="navbar-brand" href="#">E-Commerce</a>

        <ul className="navbar-nav ms-auto">
          <li className="nav-item"><a className="nav-link" href="#">Dashboard</a></li>
          <li className="nav-item"><a className="nav-link" href="#">Categories</a></li>
          <li className="nav-item"><a className="nav-link" href="#">Cart</a></li>
          <li className="nav-item"><a className="nav-link" href="#">Orders</a></li>
          <li className="nav-item"><a className="nav-link" href="#">Login</a></li>
          <li className="nav-item"><a className="nav-link" href="#">Register</a></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;


