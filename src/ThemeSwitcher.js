import React, { useState } from "react";

function ThemeSwitcher() {
  // State to hold the current background color class
  const [bgColor, setBgColor] = useState("bg-white");

  return (
    <div className={`p-6 max-w-sm mx-auto rounded-xl shadow-md space-y-4 m-4 text-center border border-gray-200 transition-colors duration-500 ${bgColor}`}>
      <h2 className="text-xl font-bold text-gray-800 bg-white/50 inline-block px-2 rounded">
        Task 2: Theme Switcher
      </h2>
      <p className="text-gray-700 bg-white/50 rounded p-1">
        Click a button to change this card's background!
      </p>

      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => setBgColor("bg-red-500")}
          className="bg-red-500 hover:opacity-80 text-white py-2 px-4 rounded shadow"
        >
          Red
        </button>
        <button
          onClick={() => setBgColor("bg-green-500")}
          className="bg-green-500 hover:opacity-80 text-white py-2 px-4 rounded shadow"
        >
          Green
        </button>
        <button
          onClick={() => setBgColor("bg-blue-500")}
          className="bg-blue-500 hover:opacity-80 text-white py-2 px-4 rounded shadow"
        >
          Blue
        </button>
        <button
          onClick={() => setBgColor("bg-gray-500")}
          className="bg-gray-500 hover:opacity-80 text-white py-2 px-4 rounded shadow"
        >
          Gray
        </button>
      </div>
      
      {/* Reset to white */}
      <button
        onClick={() => setBgColor("bg-white")}
        className="w-full mt-4 border border-gray-300 text-gray-600 py-1 rounded hover:bg-gray-50"
      >
        Reset to White
      </button>
    </div>
  );
}

export default ThemeSwitcher;