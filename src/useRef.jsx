import React from "react";
import {useState,useRef} from "react";

function Lpp(){
    const inputref = useRef(null);

    function focusInput(){
        inputref.current.focus();
    }


return (
    <div>
        <input type="text"
            ref = {inputref}
            placeholder="Enter name" />

            <button onClick={focusInput}>
                Focus
            </button>
    </div>
);
}

export default Lpp;