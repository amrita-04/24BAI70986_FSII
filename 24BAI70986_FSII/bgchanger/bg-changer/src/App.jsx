import { useState } from "react";
import "./App.css";

function App() {

  const [color, setColor] = useState("white");

  return (
    <div
      className="app"
      style={{ backgroundColor: color }}
    >

      <h1>Background Changer</h1>

      <div className="buttons">

        <button onClick={() => setColor("red")}>
          Red
        </button>

        <button onClick={() => setColor("blue")}>
          Blue
        </button>

        <button onClick={() => setColor("green")}>
          Green
        </button>

        <button onClick={() => setColor("yellow")}>
          Yellow
        </button>

      </div>

    </div>
  );
}

export default App;