import ErrorBoundary from "./ErrorBoundary";

export default function Demo({message}) 
{
    return(
        <ErrorBoundary>
        <Error1 message="" />
        </ErrorBoundary>// If you change the message to "Hello World", it will render without any issues
    );
}


function Error1({message})

{   console.log(message);
    if(typeof(message)!=='string' || !message) {
        throw new Error(" message must be a  string");
    }
    return(
        <div>
            <h2>{message}</h2>
        </div>
        
    );
}