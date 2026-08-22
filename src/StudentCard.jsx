function StudentCard({ name, course, year, branch }) {
    return (
        <div>
            <h1>Student Card</h1>
            <p>Name: {name}</p>
            <p>Course: {course}</p>
            <p>Year: {year}</p>
            <p>Branch: {branch}</p>
        </div>
    );
}

export default StudentCard;