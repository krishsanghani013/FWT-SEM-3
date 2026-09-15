import { useEffect, useState } from "react";
import Students from "../lab_17/Students";

function StudentCrud() {
  const url = "https://6aa8eaec2d442cb69d49257a.mockapi.io/faculty";
  const [faculties, setFaculties] = useState([]);
  const [name, setName] = useState("");
  const [id, setId] = useState();
  const [editId, setEditId] = useState(null);

  const getFaculties = async () => {
    fetch(url)
      .then((res) => res.json())
      .then((data) => setFaculties(data));
  };
  useEffect(() => {
    getFaculties();
  }, []);

  const addFaculty = () => {
    const student = { name, id };

    if (editId === null) {
      fetch(url, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(Students),
      }).then(() => {
        getFaculties();
        setName("");
        setId("");
      });
    } else {
      fetch(url + "/" + editId, {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(Students),
      }).then(() => {
        getFaculties();
        setName("");
        setId("");
        setEditId(null);
      });
    }
  };
  function editFaculty(faculty) {
    setName(faculty.name);
    setId(faculty.id);
    setEditId(faculty.id);
  }
  function deleteFaculty(id) {
    fetch(url + "/" + id, {
      method: "DELETE",
    }).then(() => getFaculties());
  }
  return (
    <div>
      <h1>Faculty CRUD</h1>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />
      <button onClick={addFaculty}>
        {editId === null ? "Add Faculty" : "Update Faculty"}
      </button>

      <h2>Faculty List</h2>
      {faculties.map((faculty) => (
        <div key={faculty.id}>
          <p>ID: {faculty.id}</p>
          <p>Name: {faculty.name}</p>

          <button onClick={() => editFaculty(faculty)}>Edit</button>

          <button onClick={() => deleteFaculty(faculty.id)}>Delete</button>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default StudentCrud;