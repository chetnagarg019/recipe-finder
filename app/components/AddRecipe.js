'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from "next/navigation";
import { PlusCircle } from "lucide-react";

const AddRecipe = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [steps, setSteps] = useState("");
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) {
      alert("Please login first!");
      router.push("/login");
    } else {
      setUser(storedUser);
    }
  }, [router]);

  if (!user) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !description || !image || !ingredients || !steps) {
      alert("Please fill all fields");
      return;
    }

    const newRecipe = {
      id: Date.now(),
      title,
      description,
      image,  
      ingredients: ingredients.split(","),
      steps: steps.split("\n"),
    };

    const savedRecipes = JSON.parse(localStorage.getItem("recipes")) || [];
    savedRecipes.push(newRecipe);
    localStorage.setItem("recipes", JSON.stringify(savedRecipes));

    alert("Recipe added successfully!");
    router.push("/");

    setTitle("");
    setDescription("");
    setImage("");
    setIngredients("");
    setSteps("");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-pink-100 via-orange-100 to-red-100 px-8 sm:px-16 md:24">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-2xl rounded-2xl p-6 w-full max-w-lg   "
      >
        <div className="flex flex-col items-center gap-4 ">
          <PlusCircle className="w-10 h-10 text-orange-500" />
          <h2 className="text-xl md:text-2xl font-bold text-gray-800 text-center">
            Add Your Favourite Recipe
          </h2>

          <input
            type="text"
            placeholder="Recipe Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-2 border rounded-lg  focus:outline-none"
          />

          <textarea
            placeholder="Recipe Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-2 border rounded-lg h-20 resize-none  focus:outline-none"
          />

          <input
            type="text"
            placeholder="Image URL"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className="w-full p-2 border rounded-lg  focus:outline-none"
          />

          <textarea
            placeholder="Ingredients (comma separated)"
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            className="w-full p-2 border rounded-lg h-20 resize-none  focus:outline-none"
          />

          <textarea
            placeholder="Steps (one per line)"
            value={steps}
            onChange={(e) => setSteps(e.target.value)}
            className="w-full p-2 border rounded-lg h-28 resize-none  focus:outline-none"
          />

          <button
            type="submit"
            className="w-full bg-orange-500 text-white py-2 rounded-lg font-semibold hover:bg-orange-600 transition"
          >
            Add Recipe
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddRecipe;
