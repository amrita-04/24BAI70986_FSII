import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {

    let interval;

    if (isRunning) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    }

    return () => {
      clearInterval(interval);
    };

  }, [isRunning]);

  return (
    <div className="stopwatch-container">

      <h1>Stopwatch</h1>

      <h2>{time}</h2>

      <div className="buttons">

        <button
          className="start"
          onClick={() => setIsRunning(true)}
        >
          Start
        </button>

        <button
          className="stop"
          onClick={() => setIsRunning(false)}
        >
          Stop
        </button>

        <button
          className="reset"
          onClick={() => {
            setIsRunning(false);
            setTime(0);
          }}
        >
          Reset
        </button>

      </div>

    </div>
  );
}

export default App;