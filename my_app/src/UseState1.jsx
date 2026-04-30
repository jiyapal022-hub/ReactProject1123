import {useState} from 'react';
function UseState1()
{
    const[count,setcount]=useState(0);
    console.log(count);


// let const count=0
// function increment()
// {
//     count=count+1;
//     console.log(count);
// }
return(
    <div>
        <h2>Count:{count}</h2>
        <button onClick={()=>setCount(count+1)}>Click Me</button>
        <button onClick={()=>setCount(count-1)}>decrement</button>
    </div>
)
}
export default UseState1;