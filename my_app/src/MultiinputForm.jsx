import React, {useState} from 'react';
export default function MultiinputForm()
{
const[formData,setFormData]=useState({
    name:"",
    email:"",
    passward:"",
    message:""
});

const [error,SetError]=useState("");

const handleChange=(event)=>{
    const{name,value}=event.target;

    setFormData((preData)=>({
        ...preData,
        [name]:value
    }));    
};

const handleSubmit = (event) => {
    event.preventDefault();
    console.log(formData);


//adding validations 
if(formData.name==="")
{
    SetError("Name is required");
}
else if(formData.email==="")
{
    SetError("Email is required");
}
else if(formData.Password==="")
{
    SetError("Passward is required");
}
else{
    SetError("");
    console.log("form submitted succefully , formdata")
}
};

return(
        <div>
            <form onSubmit={handleSubmit}>  
           <input type="text"
           name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder='Enter your name' /><br/>

            <input type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder='Enter your email' /> <br/>
            <input type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder='Enter your password' /> <br/>
            <br>
            </br>
            <button type='submit'>Submit</button>
             </form>


             {error && <p style={{color:"red"}}>{error}</p>}

         <p>Your Name is:{formData.name}</p>
         <p>Your Email is:{formData.email}</p>
        <p>Your Password is:{formData.password}</p>
       
        </div>
    );


}