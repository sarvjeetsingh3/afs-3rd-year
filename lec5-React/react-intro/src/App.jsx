import React from 'react'


function sum(a,b){
  return a + b;
}
// App  component
const App = () => {
  return (
    <div>
    <Header></Header>
      <h1>hello world</h1>
    </div>
    //but it looks like html
  )
}
// rule 1 : component name must start with capital letter
function Header(){
  return(
    <div>
    <div>
    <h2>logo</h2>
    </div>
    <div>
      <nav>
        <ul>
          <li className="nav-item">Home</li>
          <li className="nav-item">About</li>
          <li className="nav-item">Contact</li>
        </ul>
      </nav>
    </div>
    </div>
  )

}

export default App