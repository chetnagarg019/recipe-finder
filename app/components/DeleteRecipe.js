"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react"; // delete icon

// import default recipes
import { recipes as defaultRecipes } from "../data/recipes";

export default function DeleteRecipePage() {
  const [title, setTitle] = useState("");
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
    if (!title.trim()) {
      alert("Please enter a title");
      return;
    }

    const savedRecipes = JSON.parse(localStorage.getItem("recipes")) || [];
    const allRecipes = [...defaultRecipes, ...savedRecipes];

    const isDefault = defaultRecipes.some(
      (recipe) => recipe.title.toLowerCase() === title.toLowerCase()
    );

    if (isDefault) {
      alert("Default recipes can't be deleted.");
      return;
    }

    const updatedRecipes = allRecipes.filter(
      (recipe) => recipe.title.toLowerCase() !== title.toLowerCase()
    );

    if (updatedRecipes.length === allRecipes.length) {
      alert(`No recipe found with title "${title}"`);
      return;
    }

    const newSavedRecipes = updatedRecipes.filter(
      (r) =>
        !defaultRecipes.some(
          (d) => d.title.toLowerCase() === r.title.toLowerCase()
        )
    );

    localStorage.setItem("recipes", JSON.stringify(newSavedRecipes));

    alert("Recipe deleted successfully!");
    router.push("/");
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-r from-red-100 via-pink-100 to-orange-100 px-8 sm:px-16 md:24">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-lg border border-red-200"
      >
        <div className="flex flex-col items-center gap-6">
          <Trash2 className="w-12 h-12 text-red-500" />
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 text-center">
            Delete Your Recipe
          </h2>
          <p className="text-gray-500 text-sm text-center">
            ⚠️ Once deleted, your recipe cannot be recovered. Please type the
            recipe title carefully.
          </p>

          <input
            type="text"
            placeholder="Enter recipe title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-3 border rounded-lg  focus:outline-none"
          />

          <button
            type="submit"
            className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition"
          >
            Delete Recipe
          </button>
        </div>
      </form>
    </div>
  );
}
