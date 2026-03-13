/*import React from 'react'
import './App.css'
const App = () => {
  let[random,setRandom] = React.useState();
  return (
    <div>
      <h1>Generate 7</h1>
      <h2>{random}</h2>
      <button onClick={() => setRandom(Math.floor(Math.random() * 10))}>Generate</button>
      {random && (random==7? <h1>win</h1>:<h1>lost</h1>)}
    </div>
  )
}

export default App

import React, { createContext } from "react";
import Child1 from "./component/Grandfather";

export const DataContext = createContext();

function App() {
  let data = 10;

  return (
    <div>
      <DataContext.Provider value={data}>
        <Child1 />
      </DataContext.Provider>
    </div>
  );
}

export default App; */
import Grandfather from "./component/Grandfather";

function App() {
  return <Grandfather />;
}

export default App;