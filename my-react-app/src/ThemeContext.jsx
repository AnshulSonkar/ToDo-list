// import { createContext, useState } from "react";

// export const ThemeContext = createContext();

// function ThemeProvider({ children }) {
//   const [theme, setTheme] = useState("light");

//   const toggleTheme = () => {
//     setTheme(theme === "light" ? "dark" : "light");
//   };

//   return (
//     <ThemeContext.Provider
//       value={{ theme, toggleTheme }}
//     >
//       {children}
//     </ThemeContext.Provider>
//   );
// }

// export default ThemeProvider;


// import { createContext, useState } from "react";

// export const ThemeContext = createContext();

// function ThemeProvider({ children }) {
//   const [dark, setDark] = useState(false);

//   const toggleTheme = () => {
//     setDark(!dark);
//   };

//   return (
//     <ThemeContext.Provider value={{ dark, toggleTheme }}>
//       {children}
//     </ThemeContext.Provider>
//   );
// }

// export default ThemeProvider; 


// import { createContext, useState } from "react";

// export const ThemeContext = createContext();

// export function ThemeProvider({ children }) {
//   const [theme, setTheme] = useState("light");

//   return (
//     <ThemeContext.Provider value={{ theme, setTheme }}>
//       {children}
//     </ThemeContext.Provider>
//   );
// }