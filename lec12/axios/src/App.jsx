/* import React, { useState,useEffect } from "react";
import axios from "axios";
import "./App.css";


const App = () => {
  const [users, setUsers] = useState([]);

  async function getUsers() {
    try {
      const res = await axios.get(
        "https://jsonplaceholder.typicode.com/users"
      );
      let userData = res.data;
      setUsers(userData);
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div>
      <h1>Axios</h1>
      <button onClick={getUsers}>Fetch Users</button>

      <h2>User List</h2>
      <ul>
        {users.map(user => (
          <li key={user.id} className="user">
            {user.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;

 

import React from 'react'
let age=18;
function checkAge(){
  if(age>=18){
    return <h2>allowed</h2>
  }
  else{
    return <h2>not allowed</h2>
  }
} 
const App = () => {
  return (
    <div>
      <h1>conditional rendering</h1>
      {checkAge()}
      {age>=18?<h2>allowed</h2>:<h2>not allowed</h2>}
      {age>=18&&<h2>allowed</h2>}
    </div>
  )
}

export default App
*/
import React, { useState } from 'react'

const App = () => {

  const [number, setNumber] = useState(null);

  function generateNumber() {
    const randomNumber = Math.floor(Math.random() * 10);
    setNumber(randomNumber);
  }
  return (
    <div>
      <h1>Win or Lose Game</h1>

      <button onClick={generateNumber}>Click</button>

      <h2>Number: {number}</h2>
      {number === 7 && <h2>You Win!</h2>}
      {number !== null && number !== 7 && <h2> You Lose!</h2>}

    </div>
  )
}

export default App;