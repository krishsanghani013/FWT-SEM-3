// 1. Demonstrate useState hook in ReactJS. (A) count plus, count minus, count reset, and not below zero
import { useState } from 'react';

const Use_State = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click
      </button>
      <br /><br />
      <button onClick={() => count > 0 && setCount(count - 1)}>
        Minus
      </button>
      <br /><br />
      <button onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  )
}

export default Use_State