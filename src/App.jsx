import './App.css'
import Batsman from './Batsman'
import Counter from './Counter'

function App() {
  function handleClick() {
    alert("I am clicked")
  }

  function addFive(num) {
    alert(`${num+5}`)
  }

  const handleClick2=()=> alert("I am clicked")
  return (
    <>
      <h3>Vite + React</h3>
      <Batsman></Batsman>
      <Counter></Counter>
      <button onClick={handleClick}>Click Me</button>
      <button onClick={handleClick2}>Click Me</button>
      <button onClick={()=>addFive(10)}>Click Me</button>
    </>
  )
}

export default App
