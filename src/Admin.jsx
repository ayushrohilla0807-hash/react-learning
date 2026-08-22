import { useState } from "react";

function Admin(){
    
    const [isAdmin,setAdmin] =useState(false);
    function toggle(){
        setAdmin(!isAdmin);
    }
        
return(
        <>
        <div>
        <h1>
            User Dashboard!!
        </h1>
        <button onClick={(toggle)}>{isAdmin? "Log Out" : "Log in Admin"} </button>
        <h2>{isAdmin && <button>Delete user</button>}</h2>
        </div>
        </>
);
    
}

export default Admin;
