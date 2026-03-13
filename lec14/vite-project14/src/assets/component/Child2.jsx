import React from 'react'

function Child2(props) {
  return (
    <div><h1>Child2</h1>
   {props.data && <h4>data form child1 is {props.data}</h4>}</div>
  )
}

export default Child2