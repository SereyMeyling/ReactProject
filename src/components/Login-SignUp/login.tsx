import React, { useState } from "react";
import Navbar from "./navbar";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleInput = (event) => {
    const value = event.target.value;
    const name = event.target.name;
    if ("email" == name) {
      setEmail(value);
    } else if ("password" == name) {
      setPassword(value);
    } else {
      return setMsg("Invalid Email or Password!");
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (email === "" || password === "") {
      alert("Please enter details!");
      return;
    }

    const getDetails = JSON.parse(localStorage.getItem("user")) || [];

    const user = getDetails.find(
      (curValue) => curValue.email === email && curValue.password === password,
    );

    if (user) {
      alert("Login successfully!");
      navigate("/home");
    } else {
      setMsg("Invalid Email or Password!");
    }
  };

  return (
    <div>
      <Navbar></Navbar>
      <div>
        <p className="errMsg">{msg}</p>
        <form
          onSubmit={handleSubmit}
          action="form-control"
          className="login-form"
        >
          <div className="heading">
            <p>Log In</p>
          </div>
          <div className="account">
            <input
              type="email"
              name="email"
              className="form-control mb-2"
              id=""
              placeholder="Enter your email..."
              onChange={handleInput}
            />
            <input
              type="password"
              name="password"
              className="form-control mb-2"
              id=""
              placeholder="Enter your Password..."
              onChange={handleInput}
            />
            <p>
              Don't have an account? <a href="/">Sign Up</a>{" "}
            </p>
          </div>
          <button className="btn btn-primary">Login</button>
        </form>
      </div>
    </div>
  );
}
