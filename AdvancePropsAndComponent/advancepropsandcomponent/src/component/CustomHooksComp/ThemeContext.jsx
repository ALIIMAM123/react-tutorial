import React,{useContext,createContext, useState, useEffect} from 'react'


// create context
const ThemeContext = createContext();

// Theme Provider Component
export const ThemeProvider = ({children}) => {
    const [theme,setTheme] = useState(() => {
        const storedTheme = localStorage.getItem("theme");
       if(storedTheme && storedTheme !== undefined){
        try{
           return JSON.parse(storedTheme)
        }catch(err){
           return "light"
        }
       }
       return "light"
    });

    useEffect(() => {
    localStorage.setItem('theme' ,JSON.stringify(theme));
    },[theme])


    const handleToggle = () => {
        setTheme((prev) => {
            if(prev === 'light'){
                return 'dark'
            }else{
                return 'light'
            }
        })
    }

    const value = {
        theme,
        handleToggle
    }

    return<ThemeContext.Provider value={value}>
          {children}
    </ThemeContext.Provider>
}

// custom hook for theme 

export const useTheme = () => {
    const context = useContext(ThemeContext)
    if(!context){
     throw new Error("useTheme must be used inside ThemeProvider");
    }
    return  context;
}
