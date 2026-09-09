// 2. Create a react application with following components.
// - create a component named "F" which print one state value named "name" from "App"
// Component.
// - create component named "E" which contains "F" component.
// - create component named "D" which contains "E" component.
// - create component named "C" which contains "D" component.
// - create component named "B" which contains "C" component with button and when button is
// clicked set the state value named "name" from "App" component with the value of textbox from
// component "A".
// - create component named "A" which contains "B" component and a textbox.
// - "App" component should contains "A" component. (B)
import C from "./C";

function B({ inputName, setName }) {
  

  return (
    <div>
      <button onClick={() => setName(inputName)}>
        Set Name
      </button>

      <C name={inputName} />
    </div>
  );
}

export default B;