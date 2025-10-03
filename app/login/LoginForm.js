"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const LoginForm = () => {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  useEffect(() => {
    const existingUser = JSON.parse(localStorage.getItem("user"));
    if (existingUser) {
      router.push("/");
    }
  }, [router]);

  const handleLogin = (e) => {
    e.preventDefault();

    if (!name || !password) {
      alert("Please fill all fields");
      return;
    }

    const userObj = { name, password };
    localStorage.setItem("user", JSON.stringify(userObj));

   
    router.push("/");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-pink-200 to-yellow-200 px-8 sm:px-16 md:24">
      <form
        onSubmit={handleLogin}
        className="bg-white/90 p-6 rounded-2xl shadow-lg w-full max-w-sm border border-gray-200"
      >
        <h2 className="text-xl font-semibold mb-5 text-center text-gray-800">
          Welcome Back 👋
        </h2>

        <div className="space-y-3">
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-2.5 border rounded-lg text-sm  outline-none"
          />
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2.5 border rounded-lg text-sm  outline-none"
          />
        </div>

        <button
          type="submit"
          className="w-full mt-5 bg-red-500 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-red-600 transition"
        >
          Login
        </button>

        <p className="text-xs text-center mt-4 text-gray-600">
          Don’t have an account?{" "}
          <span className="text-red-500 hover:underline cursor-pointer">
            Sign up
          </span>
        </p>
      </form>
    </div>
  );
};

export default LoginForm;
