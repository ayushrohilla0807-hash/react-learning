import { useState } from "react";

function Input(){
    const [name,setName] = useState("");
    const [mail,setMail] = useState("");
    const [submit,setSubmit] = useState(false);

    function handleSubmit(e){
        e.preventDefault();
        setSubmit(true);
    }
    return(<>
    <div>

    <form onSubmit={handleSubmit}>
        <input
            type = "text"
            value ={name} 
            placeholder="Enter Name"
            onChange={(e)=>setName(e.target.value)}
        />
    <br/>
        <input
            type = "text"
            value ={mail} 
            placeholder="Enter Email"
            onChange={(e)=>setMail(e.target.value)}
        />
        <br />
        <button type="submit">Submit</button>
    </form>
        {submit && (<div>
        <h2>Registration Successful!</h2>
        <p>Name: {name}</p>
        <p>Email: {mail}</p>
       </div> )}
    
    </div>
    
    </>
    );
}

export default Input;