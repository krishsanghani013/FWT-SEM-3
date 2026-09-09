// Demonstrate Property Drilling in ReactJS
// 1. Create a react application with following components.
// - create a component named "F" which print one state value named "name" from "App"
// Component.
// - create component named "E" which contains "F" component.
// - create component named "D" which contains "E" component.
// - create component named "C" which contains "D" component.
// - create component named "B" which contains "C" component with textbox and a button and when
// button is clicked set the state value named "name" from "App" component.
// - create component named "A" which contains "B" component.
// - "App" component should contains "A" component. (A)
import C from "./C";
import { useState } from "react";

function B({ name, setName }) {
  const [inputName, setInputName] = useState("");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <input
        type="text"
        value={inputName}
        placeholder="Enter name"
        onChange={(e) => setInputName(e.target.value)}
      />

      <button style={{ width: "fit-content" }} onClick={() => setName(inputName)}>
        Set Name
      </button>

      <C name={name} />
    </div>
  );
}

export default B;
