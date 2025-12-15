import { createContext, useState } from "react";

// this is creating ThemeContext Object
export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  // them state
  const [theme, setTheme] = useState("light");

  
  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  // Standard colors for the app
  const colors = {
    light: {
      pageBg: "bg-gray-100 text-gray-900",
      cardBg: "bg-white text-gray-900",
      textSecondary: "text-gray-600",
      border: "border-gray-300",
      hover: "hover:bg-gray-200",
    },
    dark: {
      pageBg: "bg-gray-900 text-white",
      cardBg: "bg-gray-800 text-white",
      textSecondary: "text-gray-300",
      border: "border-gray-700",
      hover: "hover:bg-gray-700",
    },
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, colors: colors[theme] }}>
      {children}
    </ThemeContext.Provider>
  );
}
