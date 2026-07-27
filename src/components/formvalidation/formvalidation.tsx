import React, { useState } from "react";

export default function Formvalidation() {
  const [name, setName] = useState();
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const [confirmpassword, setConfirmPassword] = useState();
  const handleSubmit = (event) => {
    event.preventDefault();
    if (name && email && password && confirmpassword) {
      if (password === confirmpassword) {
        alert("Sign Up Successfully");
      } else {
        alert("Password & Confirm Password is not match!");
      }
    } else {
      alert("All Fields is required!");
    }
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <p className="heading">Sign Up</p>
        <div>
          <p className="fieldName">Name</p>
          <input
            type="text"
            onChange={(event) => setName(event.target.value)}
          />
          <p className={name ? "data" : "noData"}>
            {name ? "" : "Name is required"}
          </p>
        </div>
        <div>
          <p className="fieldName">Email</p>
          <input
            type="email"
            onChange={(event) => setEmail(event.target.value)}
          />
          <p className={email ? "data" : "noData"}>
            {email ? "" : "Email is required"}
          </p>
        </div>
        <div>
          <p className="fieldName">Password</p>
          <input
            type="password"
            onChange={(event) => setPassword(event.target.value)}
          />
          <p className={password ? "data" : "noData"}>
            {password ? "" : "Password is required"}
          </p>
        </div>
        <div>
          <p className="fieldName">Confirm Password</p>
          <input
            type="password"
            onChange={(event) => setConfirmPassword(event.target.value)}
          />
          <p className={confirmpassword ? "data" : "noData"}>
            {confirmpassword ? "" : "Confirm Password is required"}
          </p>
        </div>
        <div>
          <button>Sign Up</button>
        </div>
      </form>
    </div>
  );
}
