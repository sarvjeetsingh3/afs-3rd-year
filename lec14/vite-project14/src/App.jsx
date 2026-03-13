import React, { useState } from 'react'
import Child1 from './assets/component/Child1'
import Child2 from './assets/component/Child2'

function App() {

  const [data, setdata] = useState("");

  function getdata(value){
    setdata(value)
  }

  return (
    <div>
      <h1>App</h1>

      <h2>Data from Child1: {data}</h2>

      <Child1 getdata={getdata} />
      <Child2 />
    </div>
  )
}

export default App