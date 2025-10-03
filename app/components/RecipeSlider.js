"use client";
import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const RecipeSlider = ({ recipes = [] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(1);
  const router = useRouter();

  const handleAddRecipe = () => {
    router.push("/add-recipe");
  };

  const handleDeletRecipe = () => {
    router.push("/delet-recipe");
  };

  // Responsive cards
  useEffect(() => {
    const updateVisibleCards = () => {
      // if (window.innerWidth >= 1280) setVisibleCards(5);
      if (window.innerWidth >= 1024) setVisibleCards(4);
      else if (window.innerWidth >= 768) setVisibleCards(3);
      else if (window.innerWidth >= 640) setVisibleCards(2);
      else setVisibleCards(1);
    };
    updateVisibleCards();
    window.addEventListener("resize", updateVisibleCards);
    return () => window.removeEventListener("resize", updateVisibleCards);
  }, []);

  // const handlePrev = () =>
  //   setCurrentIndex(prev => prev === 0 ? Math.max(recipes.length - visibleCards, 0) : prev - 1);

  // const handleNext = () =>
  //   setCurrentIndex(prev => prev >= recipes.length - visibleCards ? 0 : prev + 1);

  const handlePrev = () =>
    setCurrentIndex((prev) => (prev === 0 ? recipes.length : prev - 1));

  const handleNext = () =>
    setCurrentIndex((prev) => (prev >= recipes.length - 1 ? 0 : prev + 1));

  if (!recipes || recipes.length === 0) {
    return (
      <div className="text-center py-20 text-xl text-gray-500">
        No recipes found 😔
      </div>
    );
  }

  return (
    <div className="relative container mx-auto my-2 px-4 sm:px-12 lg:px-24 ">
      <div className="flex flex-col md:flex-row justify-center md:gap-4">
        <div
          onClick={handleAddRecipe}
          className="flex justify-center items-center mt-4 mb-2 "
        >
          <button className="py-2 px-3 rounded-md bg-gradient-to-r from-red-500 to-pink-700 text-white cursor-pointer">
            Add Recipe
          </button>
        </div>

        <div
          onClick={handleDeletRecipe}
          className="flex justify-center items-center mt-4 mb-2 "
        >
          <button className="py-2 px-3 rounded-md bg-gradient-to-r from-red-500 to-pink-700 text-white cursor-pointer">
            Delete Recipe
          </button>
        </div>
      </div>

      <h1 className="text-2xl sm:text-4xl md:text-5xl my-2 font-bold mb-4 text-center">
        Popular Recipes
      </h1>

      <div className="flex justify-end items-center gap-4 mb-4 ">
        <button
          onClick={handlePrev}
          className="p-2 bg-gray-200 rounded hover:bg-gray-300 cursor-pointer"
        > 
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={handleNext}
          className="p-2 bg-gray-200 rounded hover:bg-gray-300 cursor-pointer"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      <div className="overflow-hidden ">
        <div
          className="flex gap-2 md:gap-4 transition-transform duration-500 ease-in-out"
          // style={{ transform: `translateX(-${(currentIndex * 25)}%)` }}
          style={{
            transform: `translateX(-${currentIndex * (100 / visibleCards)}%)`,
          }}
        >
          {recipes.map((recipe) => (
            <div
              key={recipe.id}
              className="flex-shrink-0 w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5 h-auto bg-gray-100 hover:scale-105 transition-transform duration-300 shadow-lg rounded-xl"
              style={{ width: `${100 / visibleCards}%` }}
            >
              <img
                src={recipe.image}
                alt={recipe.title}
                className="w-full h-72 object-cover rounded-t-xl"
              />
              <h3 className="mt-2 text-xl font-semibold text-center px-4 mb-2">
                {recipe.title}
              </h3>
              <p className="text-sm text-neutral-500 text-center px-4 sm:px-6 md:px-8">
                {recipe.description}
              </p>
              <div className="flex justify-center items-center mt-4 mb-4">
                <Link
                  href={`/recipe/${recipe.id}`}
                  className="py-2 px-3 rounded-md bg-gradient-to-r from-red-500 to-pink-700 text-white"
                >
                  View more
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecipeSlider;
