import "react";

const Students = () => {
  const students = [
    {
      id: 1,
      name: "Krish",
      course: "B.Sc (H)",
      sem: 3,
    },
    {
      id: 2,
      name: "Soham",
      course: "B.Tech",
      sem: 3,
    },
    {
      id: 3,
      name: "Kenil",
      course: "B.Sc (H)",
      sem: 2,
    },
  ];

  return <div>
    {students.map((student)=>(
        <div key={student.id}>
            <h3>{student.name}</h3>
            <p>course: {student.course}</p>
            <p>sem: {student.sem}</p>
        </div>
    ))}
  </div>;
};

export default Students;
