import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx' 
import MyCounter from '../MyCounter.jsx'
import Error1 from './Error1.jsx'
import Demo from './Error1.jsx'
import UseMemo1 from './UseMemo1.jsx'

createRoot(document.getElementById('root')).render(
 
    <StrictMode>
        <UseMemo1 />
        {/* <Demo /> */}
    </StrictMode>

    
  
)
// In this example, the App component is wrapped with StrictMode, which helps identify potential problems in the application. The MyCounter component is rendered inside StrictMode, and any issues related to it will be highlighted in the console. You can replace MyCounter with any other component you want to test for potential issues.

// Note: Make sure to import the necessary components and adjust the file paths as needed based on your project structure.

// types of errors that StrictMode can help identify include:
// 1. Unsafe lifecycle methods: StrictMode will warn you if you are using deprecated lifecycle methods that may cause issues in future versions of React.
// 2. Legacy string ref API: StrictMode will warn you if you are using the legacy string ref API, which is not recommended and may lead to unexpected behavior.
// 3. Unexpected side effects: StrictMode will help identify any side effects that may occur during rendering, such as modifying state or props directly, which can lead to bugs and performance issues.
// 4. Deprecated findDOMNode usage: StrictMode will warn you if you are using the findDOMNode method, which is not recommended and may cause issues with concurrent rendering in future versions of React.

// By using StrictMode, you can catch these potential issues early in development and ensure that your application is following best practices for future compatibility and performance.

//types of hooks that StrictMode can help identify issues with include:
// 1. useState: StrictMode will warn you if you are using the useState hook in a way that may cause issues, such as updating state directly or using it in a non-functional component.
// 2. useEffect: StrictMode will help identify any side effects that may occur during rendering when using the useEffect hook, such as modifying state or props directly, which can lead to bugs and performance issues.
// 3. useContext: StrictMode will warn you if you are using the useContext hook in a way that may cause issues, such as accessing context values outside of a provider or using it in a non-functional component.
// 4. useRef: StrictMode will help identify any issues related to the useRef hook, such as modifying refs directly or using it in a non-functional component.
// 5. useMemo and useCallback: StrictMode will warn you if you are using the useMemo or useCallback hooks in a way that may cause issues, such as relying on stale values or using them in a non-functional component.
// 6. useReducer: StrictMode will help identify any issues related to the useReducer hook, such as modifying state directly or using it in a non-functional component.
// 7. useLayoutEffect: StrictMode will warn you if you are using the useLayoutEffect hook in a way that may cause issues, such as modifying state or props directly, which can lead to bugs and performance issues.
// 8. useDebugValue: StrictMode will help identify any issues related to the useDebugValue hook, such as using it in a non-functional component or relying on it for debugging purposes in production code. 