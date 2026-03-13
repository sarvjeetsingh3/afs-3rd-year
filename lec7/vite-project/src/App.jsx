/* import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Simple Counter</h1>

      <h2>{count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

      <button 
        onClick={() => setCount(count - 1)} 
        style={{ marginLeft: "10px" }}
      >
        Decrease
      </button>
    </div>
  );
}

export default App;
*/
import { useState } from "react";

function App() {
  /*
    This function generates
    a random number from 0 to 9
  */

  const [number, setNumber] = useState(0);

  const generateRandom = () => {
    const random = Math.floor(Math.random() * 10);
    setNumber(random);
  };

  return (
    <div>
      <h1>{number}</h1>
      <button onClick={generateRandom}>
        Generate
      </button>
    </div>
  );
}

export default App;
