import React, { useState } from "react";
import MealCard from "./mealcard";

export default function Mainpage() {
  const [data, setData] = useState();
  const [search, setSearch] = useState();
  const [msg, setMsg] = useState("");

  const handleInput = (event) => {
    setSearch(event.target.value);
  };
  const myFood = async () => {
    if (search == "") {
      setMsg("Please enter name of food");
    } else {
      const get = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`,
      );
      const jsonData = await get.json();
      setData(jsonData.meals);
      setMsg("Data not found");
    }
  };
  return (
    <div className="container">
      <h1 className="head">Recipe Food</h1>
      <div className="searchBar">
        <input type="text" placeholder="Enter Food" onChange={handleInput} />
        <button onClick={myFood}>Search</button>
        <h2 className="error">{msg}</h2>
      </div>

      <MealCard detail={data}></MealCard>
    </div>
  );
}
//
// put in app.tsx
// import React, { Suspense, useState } from "react";
// import "./App.css";
// import Mainpage from "./components/foodRecipe/mainpage";
// import { Route, Routes } from "react-router-dom";
// import MealInfo from "./components/foodRecipe/mealinfo";
//    <Routes>
//   <Route path="/" element={<Mainpage />}></Route>
//   <Route path="/:mealid" element={<MealInfo />}></Route>
// </Routes>
// ;
