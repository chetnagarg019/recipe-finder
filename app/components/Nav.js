
  "use client";
  import React, { useState, useEffect } from "react";
  import { Menu, X } from "lucide-react";
  import { useRouter } from "next/navigation";

  const Nav = ({ search, setSearch }) => {
    const [sideBar, setSideBar] = useState(false);
    const [user, setUser] = useState(null);
    const router = useRouter();

    const toggle = () => setSideBar(!sideBar);

    // check localStorage for user login
    useEffect(() => {
      const storedUser = JSON.parse(localStorage.getItem("user"));
      if (storedUser) setUser(storedUser);
    }, []);

    const handleLoginClick = () => {
      router.push("/login");
    };

    const handleLogout = () => {
      localStorage.removeItem("user");
      setUser(null);
      router.push("/");
    };

    return (
      <nav className="sticky top-0 z-50 py-3 backdrop-blur-lg border-b border-neutral-700/80">
        <div className="container px-4 mx-auto relative flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center flex-shrink-0">
            <p className="text-2xl mr-2">🍴</p>
            <span className="text-2xl tracking-tight font-bold">Cookfinity</span>
          </div>

          {/* Desktop Nav Items */}
          <ul className="hidden lg:flex ml-12 space-x-10">
            <li><a href="#" className="focus:outline-none">Home</a></li>
            <li><a href="#" className="focus:outline-none">Recipes</a></li>
            <li><a href="#" className="focus:outline-none">Profile</a></li>
            <li><a href="#" className="focus:outline-none">Favorites</a></li>
            <li><a href="#" className="focus:outline-none">Contact</a></li>
          </ul>

          {/* Search Box */}
          <div className="relative w-full max-w-xs mx-4 lg:mx-0 hidden md:block">
            <input
              type="text"
              placeholder="Search recipes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border p-2 rounded-full pl-4 pr-10 focus:outline-none "
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-800 "
              >
                <X size={18} />
              </button>
            )}
          </div>

          {/* Desktop Buttons */}
          <div className="hidden lg:flex justify-center space-x-4 items-center">
            {!user ? (
              <>
                <button onClick={handleLoginClick} className="py-2 px-3 border rounded-md cursor-pointer">
                  Log In
                </button>
                <button className="bg-gradient-to-r from-red-500 to-pink-700 py-2 px-3 rounded-md text-white cursor-pointer">
                  Sign Up
                </button>
              </>
            ) : (
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white py-2 px-3 rounded-md hover:bg-red-600 cursor-pointer"
              >
                Log Out
              </button>
            )}
          </div>

          {/* Mobile Toggle Button */}
          <div className="lg:hidden md:flex flex-col justify-end">
            <button onClick={toggle}>{sideBar ? <X size={28} /> : <Menu />}</button>
          </div>
        </div>

        {/* Mobile Sidebar */}
        {sideBar && (
          <div className="fixed top-0 right-0 z-20 bg-white w-full h-screen lg:hidden flex flex-col">
              <div className="flex justify-between items-center p-4 border-b">
            <div className="flex items-center">
              <p className="text-2xl mr-2">🍲</p>
              <span className="text-2xl font-bold">Recipi-Finder</span>
            </div>
            <button onClick={toggle}>
              <X size={28} />
            </button>
          </div>
            <ul className="flex flex-col items-center mt-10 space-y-6 text-xl">
              <li><a href="#" onClick={toggle}>Home</a></li>
              <li><a href="#" onClick={toggle}>Recipes</a></li>
              <li><a href="#" onClick={toggle}>Profile</a></li>
              <li><a href="#" onClick={toggle}>Favorites</a></li>
              <li><a href="#" onClick={toggle}>Contact</a></li>
            </ul>
            <div className="flex justify-center space-x-6 mt-auto mb-10">
              {!user ? (
                <>
                  <button onClick={handleLoginClick} className="py-2 px-3 border rounded-md">Log In</button>
                  <button className="py-2 px-3 rounded-md bg-gradient-to-r from-orange-500 to-orange-800 text-white">Sign Up</button>
                </>
              ) : (
                <button
                  onClick={handleLogout}
                  className="bg-red-500 text-white py-2 px-3 rounded-md hover:bg-red-600"
                >
                  Log Out
                </button>
              )}
            </div>
          </div>
        )}
      </nav>
    );
  };

  export default Nav;
