
import {useState,createContext,useContext, Children} from "react";

// create context

const ThemeContext = createContext();

// Theme Provider

export const ThemeProvider = ({children}) => {
    const [theme,setTheme] = useState('light');

    const toggleTheme = () => {
        setTheme((prev) => (prev) === 'light' ? 'dark' : 'light')
    }

    const value = {
        theme,
        toggleTheme,
        isDark: theme === 'dark'
    }

    return <ThemeContext.Provider value={value}>
        {children}
    </ThemeContext.Provider>
}

// custom hook to use theme

export const useTheme = () => {
    const context = useContext(ThemeContext);

    if(!context){
        throw new Error("useTheme must be used within Theme Provider")
    }
    return context
}




const ThemeToggleButton = () => {
  const { theme, toggleTheme, isDark } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={`px-4 py-2 rounded ${
        isDark ? 'bg-black text-white' : 'bg-white text-black'
      }`}
    >
      Switch to {isDark ? 'Light' : 'Dark'} Mode
    </button>
  );
};


const ThemeCard = ({title,children}) => {
    const {isDark} = useTheme();
    return (
        <div className= {`${isDark ? 'bg-black text-white h-[550px] border-4': 'bg-white border-amber-100 text-black h-[550px]'}`}>
          <h3>{title || 'title'}</h3>
          <div>{children || 'children'}</div>
        </div>
    )
}


const ThemeToggler = () => {
    return (
        <div> 
           <ThemeToggleButton />
           <ThemeCard />
        </div>
    )
}

export default ThemeToggler;