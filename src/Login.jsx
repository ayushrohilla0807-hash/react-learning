import { useState } from "react";

function Login(){
    const[isLogin,setLogin] =useState(false);

    function toggle(){
        setLogin(!isLogin);
    }

    return(
        <>
        <h1>{isLogin ? "Welcome Ayush" :"You are logged out."  }</h1>
        
            <h2>{isLogin && <button onClick={toggle}> LogOut </button> }</h2>
            <h2>{!isLogin && <button onClick={toggle}> Login </button> }</h2>
        
        </>
    );
}

export default Login;