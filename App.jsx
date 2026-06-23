import { useState } from "react";

function App() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [c, setC] = useState("");
  const [d, setD] = useState("");
  const [e, setE] = useState("");
  const [largest, setLargest] = useState("");

  const findLargest = () => {
    setLargest(Math.max(a, b, c, d, e));
  };

  return (
    <div>
      <h2>Largest Number Checker</h2>

      <input type="number" onChange={(e) => setA(e.target.value)} />
      <br /><br />

      <input type="number" onChange={(e) => setB(e.target.value)} />
      <br /><br />

      <input type="number" onChange={(e) => setC(e.target.value)} />
      <br /><br />

      <input type="number" onChange={(e) => setD(e.target.value)} />
      <br /><br />

      <input type="number" onChange={(e) => setE(e.target.value)} />
      <br /><br />

      <button onClick={findLargest}>Find Largest</button>

      <h3>Largest Number: {largest}</h3>
    </div>
  );
}

export default App;