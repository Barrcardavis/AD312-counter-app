import { useState } from "react";
import "./Counter.css";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
  <div className="counter-card">
      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <button
        onClick={() => {
          setTimeout(() => {
            setCount(count + 1);
          }, 1000);
        }}
     >
        Delay
     </button>

     <button
       onClick={() => {
         setCount(count + 1);
         setCount(count + 1);
        }}
     >
        Twice
     </button>
 
     <button
       onClick={() => {
         setCount(c => c + 1);
         setCount(c => c + 1);
        }}
     >
        Correct Twice
     </button>

     <button onClick={() => setCount(0)}>
        Reset
     </button>
   
    </div>
  );
}
