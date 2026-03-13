import React, { useState } from "react";

const App = () => {

  const [users, setUsers] = useState([]);

  function addUser() {
    const newUser = {
      name: "User" + (users.length + 1),
      age: 20 + users.length
    };

    setUsers([...users, newUser]);
  }

  return (
    <div>
      <button onClick={addUser}>Add User</button>

      {users.map((u, index) => (
        <div key={index}>
          {u.name} - {u.age}
        </div>
      ))}
    </div>
  );
};

export default App;

/// virtual dom 
// lightweight copy of the real DOM

// recocillation