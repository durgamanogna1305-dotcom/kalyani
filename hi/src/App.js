/*import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;*/
/*import React from "react";
import Count from "./evng.js";
function App(){
  return(
    <div>
      <h1>Increase || Decrease</h1>
       <Count/>
    </div>
  );
}
export default App;*/
import React from "react";
import Register from"./simple";

function App() {
  return (
    <div 
    style={{ 
      textAlign: "center",
    marginTop: "100px",
    color: "lightcoral",
    backgroundColor: "lightgreen", // light background
    padding: "50px",
    borderRadius: "10px"
      }}
      >
      <h1>Sample Login Page</h1>
      <Register />
    </div>
  );
}

export default App;