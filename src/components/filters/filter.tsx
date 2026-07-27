import React, { useState } from "react";
import { Data } from "./data";

export default function Filter() {
  const [data, setData] = useState(Data);
  const [inputVal, setInputVal] = useState("");
  const selectItem = (event) => {
    setInputVal(event.target.value);
  };
  if (inputVal == "Product A to Z") {
    data.sort((a, b) => {
      let nameA = a.name;
      let nameB = b.name;
      if (nameA < nameB) {
        return -1;
      }
    });
  }
  if (inputVal == "Product Z to A") {
    data.sort((a, b) => {
      let nameA = a.name;
      let nameB = b.name;
      if (nameA > nameB) {
        return -1;
      }
    });
  }
  if (inputVal == "Price High To Low") {
    data.sort((a, b) => {
      return b.price - a.price;
    });
  }
  if (inputVal == "Price Low To High") {
    data.sort((a, b) => {
      return a.price - b.price;
    });
  }
  return (
    <div>
      <nav>
        <div className="logo">
          <h1>MYG CODING</h1>
        </div>
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
          <li>SignUp</li>
        </ul>
      </nav>
      <div className="container">
        <div className="category">
          <label htmlFor="">Category</label>
          <select name="" id="select" onChange={selectItem}>
            <option value="Product A to Z">Product A to Z</option>
            <option value="Product Z to A">Product Z to A</option>
            <option value="Price High To Low">Price High To Low</option>
            <option value="Price Low To High">Price Low To High</option>
          </select>
        </div>
        <div className="product">
          {data.map((cur, index) => {
            return (
              <div className="card" key={index}>
                <img src={cur.img} alt="" />
                <div className="text">
                  <p>Brand:{cur.brand}</p>
                  <p>Price:{cur.price}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
