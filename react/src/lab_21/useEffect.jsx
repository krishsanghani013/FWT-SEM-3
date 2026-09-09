// 2. Demonstrate useEffect hook in ReactJS (A) count plus when page render
import { useState, useEffect } from "react";

const Use_Effect = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // document.title = `You clicked ${count} times`;
    setCount(count + 1);
    console.log(`You clicked ${count} times`);
  }, []);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>Click</button>
    </div>
  );
};
export default Use_Effect;