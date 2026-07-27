import React from "react";
import { NavLink } from "react-router-dom";

export default function MealCard({ detail }) {
  return (
    <div className="meals">
      {!detail
        ? ""
        : detail.map((curItem) => {
            return (
              <div className="mealImg">
                <img src={curItem.strMealThumb} alt="" />
                <p>{curItem.strMeal}</p>
                <NavLink to={`/${curItem.idMeal}`}>
                  <button>Recipe</button>
                </NavLink>
              </div>
            );
          })}
    </div>
  );
}
