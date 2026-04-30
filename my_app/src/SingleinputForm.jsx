export default function SingleinputForm()
{
    const[name,setName]=useState("")

    const handleChange=(event)=>{
        setName(event.target.value);
    };
    return(
    <div>
        <input type="text"
        value={name}
        onChange={handleChange}

        placeholder='Enter your name' />

        <p>Your Name is:{name}</p>
    </div>
    );
}