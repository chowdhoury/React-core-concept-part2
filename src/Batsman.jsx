import { useState } from "react"

export default function Batsman() {
    const [runs, setRuns] = useState(0)
    function handleRuns(run) {
        const updatedRuns = runs + run;
        setRuns(updatedRuns)
    }
    return (
      <div>
        <h3>Player: Bangla Batsman</h3>
        <p>Scores: {runs} </p>
        <button onClick={() => handleRuns(1)}>1's</button>
        <button onClick={() => handleRuns(2)}>2's</button>
        <button onClick={() => handleRuns(3)}>3's</button>
        <button onClick={() => handleRuns(4)}>4's</button>
        <button onClick={() => handleRuns(5)}>5's</button>
        <button onClick={() => handleRuns(6)}>6's</button>
      </div>
    );
}