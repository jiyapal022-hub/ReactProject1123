import { createContext, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ChildC from './ChildC'

const data= createContext();
const data1= createContext();
const data2= createContext();
function App() {
  const name =  "Mathias Von Herharth"
  const address = "Germany"
  const age = 26
  return(
    <React.Fragment>
      <h2>useContext Hook....</h2>
      <data.Provider value={name}>
        <data1.Provider value={address}>
            <data2.Provider value={age}>
              <ChildC />
            </data2.Provider>
        </data1.Provider>
      </data.Provider>
    </React.Fragment>
  );
}

export default {data,data1,data2};
// export default App;
