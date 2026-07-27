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
// import "./components/dictionary/dictionary.css";
// import "./components/filters/filter.css";
// import "./components/foodRecipe/meal.css";
// import { BrowserRouter } from "react-router-dom";

// import "./components/formvalidation/formvalidation.css";
// import "./components/calculator/calculator.css";
// import "./components/todoList/todolist.css";
import "./components/Pagination/pagination.css";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  // <BrowserRouter>
  //   <React.StrictMode>
  //     <App />
  //   </React.StrictMode>
  // </BrowserRouter>,
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
