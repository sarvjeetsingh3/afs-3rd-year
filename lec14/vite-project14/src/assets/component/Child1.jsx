import React from 'react'

function Child1(props) {
  let getdata = props.getdata;

  function senddata() {
    let data = "Hello from Child1";  
    getdata(data);
  }

  return (
    <div>
      <h1>Child1</h1>
      <button onClick={senddata}>Send Data</button>
    </div>
  )
}

export default Child1