import "react";

const MapDemo = () => {
  const stu = ["Krish", "Bhavy", "Nemish", "Harsh", "Kenil"];
  return (
    <div>
      <ul>
        {stu.map((stu, index) => (
          <li key={index}>
            {index + 1}.{stu}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MapDemo;
