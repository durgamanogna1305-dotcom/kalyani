import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const decrease = () => {
    setCount(count - 1);
  };
   const increase = () =>{
     setCount(count + 1)
   };

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={increase}>count++</button>
      <br></br>
      <br></br>
       <button onClick={decrease}>count--</button>

    </div>
  );
}

export default Counter;