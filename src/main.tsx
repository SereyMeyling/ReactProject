import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
// import "./components/rating/star.css";
// import "./components/clock/clock.css";
// import "./components/otpinput/otp.css";
// import "./components/datetimeGreeting/datetimegreeting.css";
// import "./components/Login-SignUp/login_signup.css";
import "./components/Login-SignUp/css/bootstrap.min.css";
// import "./components/searchFilter/searchfilter.css";
// import "./components/DarkMode/darkmode.css";
import "./components/dictionary/dictionary.css";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
