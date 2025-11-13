import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="p-6 max-w-sm mx-auto bg-white rounded-xl shadow-md space-y-4 m-4 text-center border border-gray-200">
      <h2 className="text-xl font-bold text-gray-900">Task 1: Click Counter</h2>
      
      <div className="text-4xl font-bold text-blue-600 py-4">
        {count}
      </div>

      <div className="space-x-4">
        {/* Increment Button */}
        <button
          onClick={() => setCount(count + 1)}
          className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded transition duration-300"
        >
          Increment
        </button>

        {/* Reset Button */}
        <button
          onClick={() => setCount(0)}
          className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded transition duration-300"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Counter;