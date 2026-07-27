import React, { useState } from "react";

export default function TodoList() {
  const [initial, setInitial] = useState();
  const [data, setData] = useState([]);
  const getInput = (event) => {
    setInitial(event.target.value);
  };
  const getData = () => {
    let store = [...data, initial];
    setData(store);
    setInitial("");
  };
  const deleteTask = (index) => {
    let filterData = data.filter((curItem, id) => {
      return id! - index;
    });
    setData(filterData);
  };
  return (
    <div className="container">
      <div className="inputTask">
        <input
          type="text"
          placeholder="Enter Your Task"
          value={initial}
          onChange={getInput}
        />
        <button onClick={getData}>Add</button>
      </div>
      {data.map((curVal, index) => {
        return (
          <div className="taskData">
            <p>{curVal}</p>
            <p id="deleteIcon" onClick={() => deleteTask(index)}>
              🗑️
            </p>{" "}
          </div>
        );
      })}
    </div>
  );
}
