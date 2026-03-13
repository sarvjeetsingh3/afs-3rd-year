import React, { useState } from 'react'

const App = () => {

  const [color, setColor] = useState("white");

  function changeColor() {
    const randomColor = `rgb(${Math.random()*255}, ${Math.random()*255}, ${Math.random()*255})`;
    setColor(randomColor);
  }

  return (
    <div>
      <button onClick={changeColor}>Change Color</button>

      <div 
        style={{
          width: "200px",
          height: "200px",
          backgroundColor: color,
          marginTop: "20px"
        }}
      >
      </div>
    </div>
  )
}

export default App;
