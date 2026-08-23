// import StudentCard from "./StudentCard"
// import Counter from "./Counter"
// import Login from "./Login";
// import Status from "./Status"
// import Admin from "./Admin";
// import Map from "./Map";
// import Input from "./Input";

// import Lpp from "./useRef";


// function App() {

//   return (
// <>
//     {/* {students.map((student)=>
    
//       <StudentCard 
//       key ={student.id}
//       name = {student.name}
//       course = {student.course}
//       year = {student.year}
//       branch = {student.branch} />
//     )}
   
//     <Counter/>
//     <Status/>
//     <Login/>
//     <Admin/>
//     <Map/>
//     <Input/> */}

      
//       <Lpp/>
// </>
//   );
// }

// export default App;

import { BrowserRouter,Route,Routes, Link } from "react-router-dom";
import About from "./About";
import Contact from "./Contact";
import Home from "./Home";
import Student from "./Student";

function App(){
    return(
        <>
        <BrowserRouter>

            <nav>
                <Link to ="/">
                    Home
                </Link>
                {" | "}
                <Link to="/Student">
                Student
                </Link>
                {" | "}
                <Link to ="/About">
                    About
                </Link>
                {" | "}
                <Link to ="/Contact">
                    Contact
                </Link>
                

            </nav>

            <Routes>
                <Route path="/" element={<Home/>} />

                <Route path="/Student" element={<Student/>}/>

                <Route path="/About" element={<About/>}/>

                <Route path="/Contact" element={<Contact/>}/>
                
            </Routes>
        </BrowserRouter>
        </>
    );
}

export default App;

