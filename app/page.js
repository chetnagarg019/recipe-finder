"use client";
import React, { useState, useEffect } from "react";
import { recipes as initialRecipes } from "./data/recipes"; // static recipes
import Nav from "./components/Nav";
import RecipeSlider from "./components/RecipeSlider";

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [recipes, setRecipes] = useState([]);

  // 🔴 Merge static recipes with localStorage recipes
  useEffect(() => {
    const storedRecipes = JSON.parse(localStorage.getItem("recipes")) || [];
    setRecipes([...initialRecipes, ...storedRecipes]);
  }, []);

  const filteredRecipes = recipes.filter(
    (food) =>
      food.title.toLowerCase().includes(search.toLowerCase()) ||
      (food.description && food.description.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <>
      <Nav search={search} setSearch={setSearch} />
      <RecipeSlider recipes={filteredRecipes} />
     
    </>
  );
}
  
