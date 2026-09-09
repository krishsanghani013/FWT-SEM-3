import "react";

const Faculty = () => {
  const faculties = [
    {
      id: 1,
      name: "Arjun Bala",
      subject: "FWT",
    },
    {
      id: 2,
      name: "Deep Padaliya",
      subject: "SQL",
    },
    {
      id: 3,
      name: "Pradyuman Jadeja",
      subject: "DS",
    },
  ];
  return (
    <div>
      {faculties.map((faculty) => (
        <div key={faculty.id}>
          <h3>{faculty.name}</h3>
          <p>Department: {faculty.subject}</p>
        </div>
      ))}
    </div>
  );
};

export default Faculty;
