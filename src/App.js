import React from "react";
import Counter from "./Counter";
import ThemeSwitcher from "./ThemeSwitcher";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-10">
          Lab 7d: Interactive Components
        </h1>
        
        {/* Flex container to show components side by side on large screens */}
        <div className="flex flex-col md:flex-row justify-center items-start gap-8">
          <Counter />
          <ThemeSwitcher />
        </div>
      </div>
    </div>
  );
}

export default App;