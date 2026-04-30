function EventHandling1 ()
{
    const handleClick=()=>{
        alert("Working with event handling.......")
    };

    return(
        <div>
            <button onClick={handleClick}>Click...</button>
        </div>
    );
       
    }
    export default EventHandling1;

