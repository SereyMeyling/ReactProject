import React, { useState } from "react";
import image from "../../assets/loginsignup.jpg";
import Navbar from "./navbar";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const userDeatil = {
    name: "",
    email: "",
    password: "",
  };
  const [data, setData] = useState(userDeatil);
  const navigate = useNavigate();

  const handleInput = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setData({ ...data, [name]: value });
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    if (data.name == "" || data.email == "" || data.password == "") {
      alert("Enter name email password!");
    } else {
      const getData = JSON.parse(localStorage.getItem("user") || "[]");
      let arr = [];
      arr = [...getData];
      arr.push(data);
      localStorage.setItem("user", JSON.stringify(arr));
      alert("SignUp Successfully!");
      navigate("/login");
    }
  };

  return (
    <div>
      <Navbar></Navbar>
      <div className="container mt-3 signup">
        <form action="form-control" onSubmit={handleSubmit}>
          <div className="heading">
            <p>Sign Up</p>
          </div>
          <div className="account">
            <input
              type="text"
              name="name"
              className="form-control mb-2"
              id=""
              placeholder="Enter your name..."
              onChange={handleInput}
            />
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
              Already have an account? <a href="/login">Login</a>{" "}
            </p>
          </div>
          <button className="btn btn-primary">SignUp</button>
        </form>
        <div>
          <img src={image} className="image" alt="image" />
        </div>
      </div>
    </div>
  );
}
