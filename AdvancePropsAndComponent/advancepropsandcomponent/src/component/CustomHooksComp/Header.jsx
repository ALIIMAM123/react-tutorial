import { useTheme } from "./ThemeContext";
import { FaToggleOn } from "react-icons/fa";

const Header = () => {
  const { theme, handleToggle } = useTheme();
  return (
    <div
      className={`h-20 w-full flex justify-between items-center px-8   
    ${theme === "dark" ? "bg-black text-white" : "bg-white text-black"}
  `}
    >
      <div className="font-bold text-2xl">Logo</div>
      <div onClick={handleToggle}>
        {theme === "dark" ? (
          <FaToggleOn size={40} color="white" />
        ) : (
          <FaToggleOn size={40} color="black" />
        )}
      </div>
    </div>
  );
};

export default Header;
