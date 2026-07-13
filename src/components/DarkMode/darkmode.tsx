import React, { useEffect, useState } from "react";
import img1 from "../../assets/bg1.png";

export default function DarkLightMode() {
  const [state, setState] = useState("light-mode");
  const change = () => {
    if (state === "light-mode") {
      setState("dark-mode");
    } else {
      setState("light-mode");
    }
  };
  useEffect(() => {
    document.querySelector("body").className = state;
  }, [state]);
  return (
    <div>
      <div className="header">
        <nav>
          <h1>MYG CODING</h1>
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
            <li>Login</li>
            <div className="icon" onClick={change}>
              {state == "light-mode" ? <i>🌙</i> : <i>☀️</i>}
            </div>
          </ul>
        </nav>
      </div>
      <div className="main">
        <div className="mainText">
          <h1>Learn Code here</h1>
          <h3>See The Offer's</h3>
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quam dolor
            ipsum error officiis ducimus. Molestias accusantium maiores soluta
            aliquid pariatur tenetur sint voluptas voluptate voluptates iste
            quibusdam qui, earum fuga.
          </p>
          <button>Learn Now</button>
        </div>
        <div>
          <img src={img1} alt="" />
        </div>
      </div>
    </div>
  );
}
