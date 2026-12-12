import { useState } from "react";

function App() {
  // Create state
  const [count, setCount] = useState(0);

  // Increase counter
  function handleIncrease() {
    setCount((currentCount) => currentCount + 1);
  }

  // Decrease counter
  function handleDecrease() {
    setCount((currentCount) => currentCount - 1);
  }

  // Reset counter
  function handleReset() {
    setCount(0);
  }

  return (
    <div>
      <h1>My React Counter</h1>

      <h2>Count: {count}</h2>

      <button onClick={handleIncrease}>Increase</button>

      <button onClick={handleDecrease}>Decrease</button>

      <button onClick={handleReset}>Reset</button>
    </div>
  );
}

export default App;
