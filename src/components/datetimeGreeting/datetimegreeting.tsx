import React, { useState } from "react";

export default function Datetimegreeting() {
  let date = new Date();
  let currenttime = date.toLocaleTimeString();
  const [time, setTime] = useState(currenttime);
  setInterval(() => {
    let date = new Date();
    let currenttime = date.toLocaleTimeString();
    setTime(currenttime);
  }, 1000);

  let hour = date.getHours();
  let msg;

  if (hour >= 5 && hour < 12) {
    msg = "GOOD MORNING 🌄";
  }
  if (hour >= 12 && hour < 18) {
    msg = "GOOD AFTERNOON 🌞";
  }
  if (hour >= 18 && hour < 22) {
    msg = "GOOD EVENING 🌇";
  }
  if (hour > 22) {
    msg = "GOOD NIGHT 🌃";
  }
  if (hour < 5) {
    msg = "GOOD NIGHT 🌃";
  }

  return (
    <div className="container">
      <h2>Greeting You Clock😉</h2>
      <h1>{time}</h1>
      <p>{msg}</p>
    </div>
  );
}
