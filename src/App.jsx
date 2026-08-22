import StudentCard from "./StudentCard"
import Counter from "./Counter"
import Login from "./Login";
import Status from "./Status"
import Admin from "./Admin";
import Map from "./Map";
import Input from "./Input";
import Fetch from "./Fetch";

const students = [
  {
      id: 1,
      name: "Ayush",
      course: "B.E.",
      year: "3rd Year",
      branch: "IT"
  },
  {
      id: 2,
      name: "Rahul",
      course: "B.Tech",
      year: "2nd Year",
      branch: "CSE"
  },
  {
      id: 3,
      name: "Aman",
      course: "B.E.",
      year: "4th Year",
      branch: "ECE"
  }
];


function App() {

  return (
<>
    {/* {students.map((student)=>
    
      <StudentCard 
      key ={student.id}
      name = {student.name}
      course = {student.course}
      year = {student.year}
      branch = {student.branch} />
    )}
   
    <Counter/>
    <Status/>
    <Login/>
    <Admin/>
    <Map/>
    <Input/> */}

      <Fetch/>
</>
  )
}

export default App
