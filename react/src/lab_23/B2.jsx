// 23. Implement CRUD operation on Array in ReactJS
// 2. WAP to do CRUD operation on students stored as array using ReactJS. (B)

import { useState } from "react";

function B1() {
  const [students, setStudents] = useState([
    { id: 1, name: "Krish", roll: 101, course: "B.Sc CS" },
    { id: 2, name: "Nemish", roll: 102, course: "BCA" },
    { id: 3, name: "Kenil", roll: 103, course: "B.Tech" },
  ]);

  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [course, setCourse] = useState("");

  const [editId, setEditId] = useState(null);

  const addStudent = () => {
    const newStudent = {
      id: students.length + 1,
      name: name,
      roll: roll,
      course: course,
    };

    setStudents([...students, newStudent]);

    setName("");
    setRoll("");
    setCourse("");
  };

  const editStudent = (student) => {
    setName(student.name);
    setRoll(student.roll);
    setCourse(student.course);
    setEditId(student.id);
  };

  const updateStudent = () => {
    setStudents(
      students.map((student) =>
        student.id === editId
          ? {
              ...student,
              name: name,
              roll: roll,
              course: course,
            }
          : student,
      ),
    );

    setEditId(null);
    setName("");
    setRoll("");
    setCourse("");
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  return (
    <div>
      <h2>Student CRUD</h2>

      <input
        type="text"
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Roll Number"
        value={roll}
        onChange={(e) => setRoll(e.target.value)}
      />

      <input
        type="text"
        placeholder="Course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      />

      {editId === null ? (
        <button onClick={addStudent}>Add Student</button>
      ) : (
        <button onClick={updateStudent}>Update Student</button>
      )}

      <hr />

      <h3>Student List</h3>

      {students.map((student) => (
        <div className="card" style={{ width: "18rem" }} key={student.id}>
          <div className="card-body">
            <h5 className="card-title">{student.name}</h5>
            <h6 className="card-subtitle mb-2 text-muted">
              Student ID: {student.id}
            </h6>
            <p className="card-text">Roll No.: {student.roll}</p>
            <p className="card-text">Course: {student.course}</p>
            <button
              className="card-link btn btn-link p-0"
              onClick={() => editStudent(student)}
            >
              Edit
            </button>
            <button
              className="card-link btn btn-link p-0"
              onClick={() => deleteStudent(student.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default B1;
