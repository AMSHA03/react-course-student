import { useState } from "react";

function Item({ item, onToggle, onRemove }) {
  return (
    <li>
      <input
        type="checkbox"
        checked={item.packed}
        onChange={() => onToggle(item.id)}
      />

      <span>{item.description}</span>

      <button onClick={() => onRemove(item.id)}>Remove</button>
    </li>
  );
}

function App() {
  const [items, setItems] = useState([
    { id: 1, description: "Clothes", packed: false },
    { id: 2, description: "Shoes", packed: false },
    { id: 3, description: "Toothbrush", packed: true },
    { id: 4, description: "Passport", packed: false },
  ]);

  function handleToggle(id) {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item,
      ),
    );
  }

  function handleRemove(id) {
    setItems((currentItems) => currentItems.filter((item) => item.id !== id));
  }

  return (
    <div>
      <h1>My Travel Packing List</h1>

      <ul>
        {items.map((item) => (
          <Item
            key={item.id}
            item={item}
            onToggle={handleToggle}
            onRemove={handleRemove}
          />
        ))}
      </ul>
    </div>
  );
}

export default App;
