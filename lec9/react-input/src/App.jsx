import React, { useState , useRef} from 'react'

const App = () => {
//let [name,setName] = useState("");
let inpRef=useRef();
  let [showName,setShowName] = useState("");

 // function changeName(inpName){
 //   console.log(inpName)
 //   name=inpName
 // }

  function chnageShowName(){
    setShowName(inpRef.current.value)
  }

  return (
    //<div>
     // <h1>useRef</h1>
    //  <input onChange={(e)=>changeName(e.target.value)} type="text" placeholder="Enter text here" />
    //  <button onClick={chnageShowName}>Click</button>
    //  <h1>name is {showName} </h1>
    //</div>
     <div>
      <h1>useRef</h1>
      <input ref={inpRef}  type="text" placeholder="Enter text here" />
      <button onClick={chnageShowName}>Click</button>
      <h1>name is {showName} </h1>
    </div>
  )
}

export default App
