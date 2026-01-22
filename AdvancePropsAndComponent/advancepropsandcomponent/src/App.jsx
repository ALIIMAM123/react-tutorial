// import { useState } from 'react'

// // import './App.css'
// import BasicProps from './component/BasicProps'
// import ChildrenProps from './component/ChildrenProps'
// import ComplexProps from './component/ComplexProps'
// import RefProps from './component/RefProps'
// import ThemeToggler,{ThemeProvider, useTheme} from './component/ThemeToggler'

// import { FaCog, FaChild, FaPaintBrush } from 'react-icons/fa'; // Font Awesome Icons
// import { MdFlipToFront, MdSettingsInputComponent } from 'react-icons/md'; // Material Design Icons


// function Navigation(){
//    const isDark = true;

// const sections = [
//   { id: 'basic', label: "Basic Props", icon: <FaCog size={24} color="#4CAF50" /> },  // Gear icon for settings
//   { id: 'ref', label: "ref Props", icon: <MdFlipToFront size={24} color="#2196F3" /> },  // Flip icon for ref
//   { id: 'children', label: "children Props", icon: <FaChild size={24} color="#FF9800" /> },  // Child icon for children
//   { id: 'complex', label: "complex Props", icon: <MdSettingsInputComponent size={24} color="#9C27B0" /> },  // Settings for complex
//   { id: 'theme', label: "theme Props", icon: <FaPaintBrush size={24} color="#FF5722" /> },  // Paintbrush icon for theme
// ];

// return (
//   <nav className= {`sticky top-0 z-50 shadow-md`}>
//     <div className=''>
//       <div className=' flex items-center justify-center'>
//         {
//           sections.map((section) => (
//             <button 
//               className={`px-4 py-2 rounded-lg font-small transition-all hover:bg-sky-800 bg-blue-600 text-white mr-2 mt-2 cursor-pointer flex  gap-4`}
//             key={section.id}>
//                <span>{section.icon}</span>
//                <span>{section.label}</span>
//             </button>
//           ))
//         }
//       </div>
//     </div>
//   </nav>
// )
 
// }

// function AppContent(){
//   // const isDark = true
//   const  {isDark} =  useTheme()

//     return  <div
//   className={`min-h-screen ${
//     isDark ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'
//   }`}
// >
//       <Navigation/>
//        <div className="container mx-auto px-4 py-8">
//         <header className= {`text-center mb-12 transition-colors ${isDark ? 'text-white' : 'text-gray-800'}`}>
//         <h1 className='text-5xl font-bold mb-4'>React Props Explained </h1>
//         <p className= {`text-center mb-12 transition-colors ${isDark ? 'text-white' : 'text-gray-800'}`}>A comprehensive guide to understanding props in React</p>
//         </header>
//         <div className='space-y-8'>
//           <div id="basic" className='scroll-mt-200'>
//             <BasicProps />
//           </div>
//            <div id="basic" className='scroll-mt-200'>
//             <RefProps />
//           </div>
//            <div id="basic" className='scroll-mt-200'>
//             <ChildrenProps />
//           </div>
//            <div id="basic" className='scroll-mt-200'>
//             <ComplexProps />
//           </div>
//           <div id="basic" className='scroll-mt-200'>
//             <ThemeToggler />
//           </div>
//         </div>
//        </div>
//     </div>
// }

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//      <>
//      <ThemeProvider>
//       <AppContent />
//      </ThemeProvider>
//     </>
//   )
// }

// export default App


import { FaToggleOn } from "react-icons/fa";
// import { ThemeProvider } from "./component/CustomHooksComp/ThemeContext";
import { useTheme } from "./component/CustomHooksComp/ThemeContext";
import { ThemeProvider } from "./component/CustomHooksComp/ThemeContext";
import Homepage from "./component/CustomHooksComp/Homepage";

import Header from "./component/CustomHooksComp/Header";

const App = () => {
  
  return(
    <>
    <ThemeProvider>
       <Header />
       <Homepage />
    </ThemeProvider>
    </>
  )
}

export default App;