"use client";
import { useEffect, useState } from "react";
import { recipes as initialRecipes } from "../../data/recipes";
import Link from "next/link";
import { useRouter } from "next/navigation"; //..

export default function RecipeDetail({ params }) {
  const [recipe, setRecipe] = useState(""); //initially null
  const router = useRouter(); //..
  const [id, setId] = useState(null); //..
  // const recipe = recipes.find((r) => r.id.toString() === params.id); //normal tarike se

  useEffect(() => {
    //..............................................................
    const currentId = window.location.pathname.split("/").pop(); // last part of URL
    setId(currentId);
  }, []);

  useEffect(() => {
    if (!id) return;

    const storedRecipes = JSON.parse(localStorage.getItem("recipes")) || [];

    const allrecipes = [...initialRecipes, ...storedRecipes];

    const found = allrecipes.find((r) => r.id.toString() === id);

    setRecipe(found);
  }, [id]);

  if (!recipe) {
    return (
      <div className="text-center py-20 text-2xl text-red-500 font-semibold">
        ❌ Recipe not found
      </div>
    );
  }
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      {/* Hero Section: Image + Floating Title */}
      <div className="md:flex md:items-center md:gap-10">
        {/* Image */}
        <div className="md:w-1/2 relative group">
          <img
            src={recipe.image}
            alt={recipe.title}
            className="w-full h-[350px] md:h-[400px] object-cover rounded-2xl shadow-2xl "
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
        </div>

        {/* Floating Title + Short Intro */}
        <div className="md:w-1/2 mt-6 md:mt-0 relative">
          <div className="bg-white/90 backdrop-blur-md rounded-xl p-6 shadow-lg border-l-4 border-orange-500">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-orange-700 mb-4">
              {recipe.title}
            </h1>
            <p className="text-gray-700 text-lg leading-relaxed">
              A delicious {recipe.title} recipe that is perfect for any
              occasion! Follow the steps and enjoy a homemade meal with family
              and friends.
            </p>
          </div>
        </div>
      </div>

      {/* Ingredients & Steps Section */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Ingredients */}
        <div className="md:col-span-1 bg-white/80 backdrop-blur-md shadow-lg rounded-xl p-6 border-l-4 border-orange-500 hover:scale-[1.02] transition-transform duration-300">
          <h2 className="text-2xl font-bold text-orange-700 mb-4 flex items-center gap-2">
            🍴 Ingredients
          </h2>
          <ul className="space-y-2 text-gray-800 leading-relaxed">
            {recipe.ingredients.map((ing, i) => (
              <li key={i} className="flex items-center gap-2">
                ✅ <span>{ing}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Steps */}
        <div className="md:col-span-2 bg-white/80 backdrop-blur-md shadow-lg rounded-xl p-6 border-l-4 border-pink-500 hover:scale-[1.02] transition-transform duration-300">
          <h2 className="text-2xl font-bold text-pink-600 mb-4 flex items-center gap-2">
            👩‍🍳 Steps
          </h2>
          <ol className="space-y-6 relative border-l-2 border-pink-300 pl-6">
            {recipe.steps.map((step, i) => (
              <li key={i} className="relative">
                <span className="absolute -left-8 top-1 w-5 h-5 rounded-full bg-pink-500 text-white text-xs flex items-center justify-center ">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Back Button */}
      <div className="flex justify-center mt-12">
        <Link
          href="/"
          className="px-6 py-3 rounded-lg bg-gradient-to-r from-orange-500 to-pink-600 text-white font-semibold shadow-md hover:scale-105 transition-transform"
        >
          ⬅ Back to Recipes
        </Link>
      </div>
    </div>
  );
}

//params ko next13+ me directly use nhi krte router ka use krke id li haii
