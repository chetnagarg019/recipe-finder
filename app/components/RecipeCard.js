"use client";
import React from "react";

const RecipeCard = ({ recipe }) => {
  return (
    <div className="border p-4 rounded shadow hover:shadow-lg cursor-pointer ">
      <img
        src={recipe.image}
        alt={recipe.title}
        className="w-full h-64 object-cover rounded"
      />
      <h3 className="mt-2 text-xl font-semibold">{recipe.title}</h3>
       <p className="text-xl text-red-900">{recipe.description}</p>
      
    </div>
  );
};

export default RecipeCard;
