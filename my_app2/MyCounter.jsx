import {useState,useReducer} from 'react';
const initialstate=0;
const reducer1=(count,action)=>{
    switch(action)
    {
        case 'INCREMENT':
            return count+1;
        case 'DECREMENT':
            return count-1;
        default:
            return count;
    }
}
function MyCounter()
{
    const[count,setCount]=useReducer(reducer1,initialstate);
    console.log(count);



return(
    <div>
        <h2>Count:{count}</h2>
        <button onClick={() => setCount('INCREMENT')}>increment</button>
        <button onClick={() => setCount('DECREMENT')}>decrement</button>        
    </div>
)
}
export default MyCounter;