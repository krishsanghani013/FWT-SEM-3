// 23. Implement CRUD operation on Array in ReactJS
// 3. WAP to do CRUD operation on faculties stored as array using ReactJS. (C)

import { useState } from "react";

function C1() {
  // Faculty Array
  const [faculties, setFaculties] = useState([
    {
      id: 1,
      name: "Dr. Patel",
      department: "Computer Science",
      subject: "Data Structures",
    },
    {
      id: 2,
      name: "Prof. Shah",
      department: "Information Technology",
      subject: "Web Development",
    },
    {
      id: 3,
      name: "Dr. Mehta",
      department: "Computer Science",
      subject: "Database",
    },
  ]);

  // Input values
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [subject, setSubject] = useState("");

  // ID of faculty being edited
  const [editId, setEditId] = useState(null);

  // ADD FACULTY
  const addFaculty = () => {
    const newFaculty = {
      id: faculties.length + 1,
      name: name,
      department: department,
      subject: subject,
    };

    setFaculties([...faculties, newFaculty]);

    setName("");
    setDepartment("");
    setSubject("");
  };

  // EDIT FACULTY
  const editFaculty = (faculty) => {
    setName(faculty.name);
    setDepartment(faculty.department);
    setSubject(faculty.subject);
    setEditId(faculty.id);
  };

  // UPDATE FACULTY
  const updateFaculty = () => {
    setFaculties(
      faculties.map((faculty) =>
        faculty.id === editId
          ? {
              ...faculty,
              name: name,
              department: department,
              subject: subject,
            }
          : faculty,
      ),
    );

    setEditId(null);
    setName("");
    setDepartment("");
    setSubject("");
  };

  // DELETE FACULTY
  const deleteFaculty = (id) => {
    setFaculties(faculties.filter((faculty) => faculty.id !== id));
  };

  return (
    <div>
      <h2>Faculty CRUD</h2>

      {/* Input Fields */}

      <input
        type="text"
        placeholder="Faculty Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Department"
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      />

      <input
        type="text"
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />

      {/* Add / Update Button */}

      {editId === null ? (
        <button onClick={addFaculty}>Add Faculty</button>
      ) : (
        <button onClick={updateFaculty}>Update Faculty</button>
      )}

      <hr />

      {/* Faculty Table */}

      <h3>Faculty List</h3>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Subject</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {faculties.map((faculty) => (
            <tr key={faculty.id}>
              <td>{faculty.id}</td>

              <td>{faculty.name}</td>

              <td>{faculty.department}</td>

              <td>{faculty.subject}</td>

              <td>
                <button onClick={() => editFaculty(faculty)}>Edit</button>

                <button onClick={() => deleteFaculty(faculty.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default C1;
