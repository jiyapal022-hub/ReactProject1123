// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
// import Demo from './Demo.jsx'
// import FruitList from './FruitList.jsx'
// import Variables from './Variables.jsx'
// import Arrays from './Arrays.jsx'
// import StudentClass from './StudentClass.jsx'
// import EventHandling1 from './EventHandling1.jsx'
// import StudentProps from './StudentProps.jsx'
// import Condition2 from'./Condition2.jsx'
// import UseState1 from'./UseState1.jsx'
// import UseEffect1 from'./UseEffect1.jsx'
// import { createBrowserRouter, RouterProvider } from 'react-router-dom'
// import Home from'./Pages/Home.jsx'
// import About from'./Pages/About.jsx'
// import Contact from'./Pages/Contact.jsx'
// import SingleinputForm from'./SingleinputForm.jsx'
import { RouterProvider} from 'react-router-dom';
// import MultiinputForm from'./MultiinputForm.jsx'
import MultiFormHook from'./MultiFromHook.jsx'

// const router=createBrowserRouter([
//   {
//     path:"/",
//     element:<App/>,
//     children:[
//       {path:"/",
//     element:<Home/>},
//     {path:"/About",
//     element:<About/>},
//     {path:"/Contact",
//     element:<Contact/>},
//     ]
//   }
// ])

import 'Bootstrap/dist/css/bootstrap.min.css';
import { StrictMode } from 'react';

createRoot(document.getElementById('root')).render
(
  <StrictMode>
  {/* <MultiinputForm/> */}
  <MultiFormHook/>
  </StrictMode>
);

 /*
<button className="btn btn-primary">Bootstrap_Demo</button>
      <App />
    <Demo/>
    <FruitList/>
    <Variables/>
    <Arrays/>
    <StudentClass name="matthias"/>
     <EventHandling1/> 
     <StudentProps name="jiya" marks="95" />   
    < Condition2/>  
//     <UseState1/> 
//     <UseEffect1/>
//   </StrictMode>,
<StrictMode>
<SingleinputForm/>
</StrictMode>*/

