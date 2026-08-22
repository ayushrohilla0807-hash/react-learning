import { useState,useEffect } from "react";

function Fetch(){
    const [users,setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error,setError] = useState("");
    const [search,setSearch] = useState("");

    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to fetch data");
            }
    
            return response.json();
        })
        .then(data => {
            setUsers(data);
            setLoading(false);
        })
        .catch(error => {
            setError(error.message);
            setLoading(false);
        });
    },[])

    

    return(
        <div>
            {error && <p>{error}</p>}
            {loading && <p>"Loading.."</p>}

            <input>
                value={search}
                onChange  ={(e) => setSearch(e.target.value)}
                palceholder = "search"
            </input>

            {users.map((user)=>
              <div key={user.id}>
                <h1>Name: {user.name}</h1>
                         {user.email}
                         <br />
                         {user.address.city}

                </div>
            
            // <p key={user.id}>

            //     {user.name}
            //     <br />
            //     {user.email}
            //     <br />
            //     {user.address.city}
            //     <br />
            //     <br />
            // </p>
              )}
        </div>
        
    );
}

export default Fetch;