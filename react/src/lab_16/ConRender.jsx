import React from "react";

const ConRender = () => {
  const elem = {
    a: true,
    b: false,
  };
  return (
    <div>
      <h1>Conditional Rendering</h1>
      {elem.a && <p>Element A is true</p>}
      {elem.b && <p>Element B is true</p>}
    </div>
  );
};

export default ConRender;
