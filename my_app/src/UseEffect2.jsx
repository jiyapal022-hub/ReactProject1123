import { useEffect, useState } from "react";

const [count,setCount] = useState(0);
const [counter,setCounter] = useState

useEffect(()=>{
    console.log('side effect code')
},[count]);

return(
    <div>
        <h2>Count;(count)</h2>
        <button onClick={()=>setCount(count+1)}>increment</button>
           <button onClick={()=>setCounter(count+1)}>counter</button>
    </div>
);