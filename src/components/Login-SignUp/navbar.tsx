import React from "react";
import imglogo from "../../assets/LoginImage.jpg";

export default function Navbar() {
  return (
    <div className="navbar-dark">
      <nav>
        <ul>
          <li>
            <img className="logo" src={imglogo} alt="" />
            <a className="welcome">Welcome~</a>
            <a href="/">SignUp</a>
            <a href="/login">Login</a>
          </li>
        </ul>
      </nav>
    </div>
  );
}
