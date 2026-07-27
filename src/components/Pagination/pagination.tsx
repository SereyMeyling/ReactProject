import React, { useState } from "react";
import { Data } from "../filters/data";

export default function Pagination() {
  const [store, setStore] = useState(Data);
  const [data, setData] = useState("");
  const [pageNo, setPageno] = useState(1);

  const nextButtons = Array.from({ length: 4 }, (_, index) => pageNo + index);
  const preButtons = Array.from({ length: 3 }, (_, index) => pageNo - 1 - index)
    .filter((value) => value > 0)
    .reverse();

  const mergeArr = [...preButtons, ...nextButtons];

  let filterOut = store.filter((curValue) => {
    return <>{pageNo}</>;
  });
  const handlePrev = () => {
    setPageno(pageNo - 1);
  };
  const handleNext = () => {
    setPageno(pageNo + 1);
  };
  return (
    <div>
      {filterOut.map((cur) => {
        return (
          <div className="image-container ">
            <img src={cur.img} alt="" />
          </div>
        );
      })}
      <div className="buttons">
        {pageNo > 1 ? <button onClick={handlePrev}>Prev</button> : ""}
        {mergeArr.map((curValue) => {
          return (
            <button
              onClick={() => setPageno(curValue)}
              className={curValue == pageNo ? "active" : ""}
            >
              {curValue}
            </button>
          );
        })}
        <button onClick={handleNext}>Next</button>
      </div>
    </div>
  );
}
