import React, { useState } from "react";

export default function DigitalClock() {
  const curTime = new Date().toLocaleTimeString();
  const [time, setTime] = useState(curTime);
  const update = () => {
    const curTime = new Date().toLocaleTimeString();
    setTime(curTime);
  };
  setInterval(() => {
    update();
  }, 1000);
  return (
    <div className="container">
      <h1 className="color">Digital Clock</h1>
      <h2>{time}</h2>
    </div>
  );
}
