import { useState } from "react";

function PackingList({ items }) {
  if (items.length === 0) {
    return <p>Your packing list is empty.</p>;
  }

  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function App() {
  const [packed, setPacked] = useState(false);

  function handleToggle() {
    setPacked((currentPacked) => !currentPacked);
  }

  return (
    <div>
      <h1>My Packing List</h1>

      <h2>Travel Bag</h2>

      {packed ? (
        <p>This item is packed!</p>
      ) : (
        <p>This item is not packed yet.</p>
      )}

      {packed && <p>✅ Ready for your trip!</p>}

      <button onClick={handleToggle}>
        {packed ? "Unpack Item" : "Pack Item"}
      </button>

      <PackingList items={[]} />
    </div>
  );
}

export default App;
