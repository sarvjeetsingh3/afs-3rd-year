import React, { use, useEffect,useState } from 'react'


const App = () => {
  let [count, setCount] = useState(0);
  let[random,setRandom] = useState('0');

  function someWork(){
    console.log('some work');
  }

  function runonCountchange(){
    console.log('count change');

  }

 // someWork(); //this fuction will run on each and every re-render , but if you want to tun run this function only on the first render then you have to use useEffect hook

 useEffect(() => {
  someWork();
 }, [])


 useEffect(() => {  runonCountchange();
 }, [count])
  return (
    <div>
      <h1>useEffect</h1>
      <button onClick={() => setCount(count + 1)}>Click me</button>
      <button onClick={() => setRandom(Math.random())}>Change random</button>
      <h1>count is {count}</h1>
      <h1>random is {random}</h1>
    </div>
  )
}

export default App