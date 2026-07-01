import { useState } from "react";

function App() {

  const [students, setStudents] = useState([
    "Rahul",
    "Ramesh",
    "Suresh",
    "Mahesh"
  ]);

  function addStudent() {
    setStudents([...students, "Rohit"]);
  }

  return (
    <div>

      <h1>Student Management</h1>

      <button onClick={addStudent}>
        Add Student
      </button>

      {students.map((student) => (
        <h3>{student}</h3>
      ))}

    </div>
  );
}

export default App;