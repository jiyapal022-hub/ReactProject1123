import { useEffect,useState } from "react";

function UseEffect1()
{
   const [count,setCount]=useState(0);
   useEffect(()=>{
    console.log("useEffect called");
   },[]);
   return(
<div>
        <h2>Count:{count}</h2>
    <button onClick={()=>setCount(count+1)}>increment</button>
    </div>
   );

}

export default UseEffect1;
// types of hooks in React
// 1. useState: Used for managing local state in functional components.
// 2. useEffect: Used for handling side effects in functional components.
// 3. useContext: Used for accessing context values in functional components.
// 4. useRef: Used for creating mutable references that persist across renders.
// 5. useMemo: Used for memoizing expensive calculations and avoiding unnecessary re-renders.
// 6. useCallback: Used for memoizing functions and avoiding unnecessary re-creations.
// 7. useReducer: Used for managing complex state logic in functional components.
// 8. useLayoutEffect: Similar to useEffect but fires synchronously after all DOM mutations.
// 9. useDebugValue: Used for adding custom labels to custom hooks for debugging purposes.
// useEffect is a hook in React that allows you to perform side effects in functional components. It takes two arguments: a function that contains the side effect logic, and an optional array of dependencies. The function will be called after the component renders, and it can be used for tasks such as fetching data, subscribing to events, or manipulating the DOM. The dependencies array allows you to specify when the effect should be re-run, based on changes to specific values. If the dependencies array is empty, the effect will only run once after the initial render.
// In the example above, the useEffect hook is used to log a message to the console every time the component renders. The empty dependencies array means that the effect will only run once after the initial render. When the button is clicked and the count state is updated, the component will re-render, but the useEffect will not be called again because it has no dependencies.