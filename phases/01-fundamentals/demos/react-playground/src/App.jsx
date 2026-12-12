function TripControls({ onChoose }) {
  return (
    <div>
      <button onClick={() => onChoose("back")}> Back</button>

      <button onClick={() => onChoose("Forward")}> Forward</button>
    </div>
  );
}

function App() {
  function handleDirection(direction) {
    console.log("Selected direction", direction);
  }
  return (
    <div>
      <h1>My Trip Controls</h1>

      <TripControls onChoose={handleDirection} />
    </div>
  );
}
export default App;
