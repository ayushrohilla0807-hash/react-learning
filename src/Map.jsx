

function Map(){

    const names = [
        "Ayush",
        "Rahul",
        "Aman",
        "Rohan",
        "Priya"
    ];

   return(
    <>
    {names.map((nam)=>
    (<div key={nam}>
        <h1>{nam}</h1>
        </div>))}
    </>
   );
}
export default Map;