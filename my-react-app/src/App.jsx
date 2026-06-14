// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Get started</h1>
//           <p>
//             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           type="button"
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }

// export default App
// import React from 'react'
// import Todo from './Todo'

// function App() {
//   return (
// <div>
      
//       <Todo/>
   
//     </div>
//   )
// }

// export default App




// import React, { useContext } from "react";
// import ThemeProvider, { ThemeContext } from "./ThemeContext";
// import Box from "./Box";
// import "./App.css";

// function Content() {
//   const { toggleTheme } = useContext(ThemeContext);

//   return (
//     <>
//       <button onClick={toggleTheme}>
//         Change Theme
//       </button>

//       <Box />
//     </>
//   );
// }

// function App() {
//   return (
//     <ThemeProvider>
//       <Content />
//     </ThemeProvider>
//   );
// }

// export default App; 


// import ThemeProvider from "./ThemeContext";
// import ThemeBoxes from "./ThemeBoxes";
// import "./App.css";

// function App() {
//   return (
//     <ThemeProvider>
//       <ThemeBoxes />
//     </ThemeProvider>
//   );
// }

// export default App; 


// import { useContext } from "react";
// import { ThemeProvider, ThemeContext } from "./ThemeContext";
// import Toolbar from "./Toolbar";
// import "./App.css";

// function Content() {
//   const { theme } = useContext(ThemeContext);

//   return (
//     <div className={theme}>
//       <h1>useContext Demo</h1>

//       <p>
//         Click the Bottom button → Whole theme will change to app
//         Without passing props .
//       </p>

//       <Toolbar />
//     </div>
//   );
// }

// function App() {
//   return (
//     <ThemeProvider>
//       <Content />
//     </ThemeProvider>
//   );
// }

// export default App; 




import React, { useMemo } from 'react';
import useCounter from './useCounter';

function App() {
  // Note: This assumes useCounter returns an object. 
  let { count, inc, dec, reset } = useCounter(0);

  function Child(){
    return(console.log("child")
  )
  }
  let M=useMemo(()=>{
    return(
      console.log("mmm")
    )

  })

  // let total = useMemo(()=>{
  //   let res=0;
  //   for(let i=0;i<1000;i++){
  //     res+=i;

  //   }return res

  // },[])

  return (
    <div>
      <h3>{count}</h3>
      {/* <h1>{total}</h1> */}
      {/* Swapped the functions to match the correct button text */}
      <button onClick={dec}>--</button>
      <button onClick={inc}>++</button>
      <button onClick={reset}>reset</button>
      <Child/>
    </div>

  );
}

export default App;