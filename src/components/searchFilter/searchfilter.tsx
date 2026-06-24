import React, { useState } from "react";
import { Data } from "./data";

export default function Searchfilter() {
  const [store, setStore] = useState(Data);
  const [data, setData] = useState("");
  const getData = (e) => {
    setData(e.target.value);
  };
  let filterOut = store.filter((curValue) => {
    return (
      curValue.name.toLowerCase().includes(data) ||
      curValue.brand.toLowerCase().includes(data)
    );
  });
  return (
    <div className="container">
      <input
        className="form-control mt-3"
        type="text"
        placeholder="Search Here..."
        onChange={getData}
      />
      <div className="type">
        <h3>Name</h3>
        <h3>Brand</h3>
        <h3>Image</h3>
      </div>
      {filterOut.map((cur) => {
        return (
          <div className="itemlist">
            <p>{cur.name}</p>
            <p>{cur.brand}</p>
            <img src={cur.img} alt="" />
          </div>
        );
      })}
    </div>
  );
}
