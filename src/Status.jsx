import { useState } from "react";

function Status() {
    const [status, setStatus] = useState(false);

    function Toggle() {
        setStatus(!status);
    }

    return (
        <div>
            <h1>{status ? "ON" : "OFF"}</h1>

            <button onClick={Toggle}>
            {status ? "Turn OFF" : "Turn ON"}
            </button>
        </div>
    );
}

export default Status;