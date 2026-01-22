import React from "react";
import { useTheme } from "./ThemeContext";

const Homepage = () => {
  const { theme } = useTheme();
  return (
    <div
      className={` h-[calc(100vh-5rem)]
        flex justify-center items-center
         ${
        theme === "dark" ? "bg-black text-white" : "bg-gray-200 text-black"
      }`}
    >
      This is Homepage
    </div>
  );
};

export default Homepage;
