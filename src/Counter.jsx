import { useState } from "react";
import { useEffect } from "react";

function Counter(){
    const[count,setcount] = useState(0);

    function Increase(){
        setcount(count+1);
    }

    function Decrease(){
        setcount(count-1);
    }
    function Reset(){
        setcount(0);
    }
    useEffect(()=>
        {
            document.title = `Count ${count}`;
        },[count]);

    return (
        <div>
            <h1>{count}</h1>
            <button onClick={Increase}>
                Increase
            </button>
            <br/>
            <button onClick={Decrease}>
                Decrease
            </button>
            <br/>
            <button onClick={Reset}>
                Reset
            </button>
        </div>
    )
}

export default Counter;