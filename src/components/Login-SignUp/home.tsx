import React from "react";
import Navbar from "./navbar";

export default function Home() {
  return (
    <div>
      <Navbar></Navbar>
      <div className="home">
        <h2>Welcome everyone!</h2>
        <a href="/login" className="btn btn-primary">
          Logout
        </a>
      </div>
    </div>
  );
}
