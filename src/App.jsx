import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './Counter'
function App() {

  const[Fruit,setFruit] = useState("Hillo");

  const handelFruit=()=>{
    setFruit("Banana")


  }

  return (
    <>
    <h1>React States</h1>
    <h1>{Fruit}</h1>
    <button onClick={handelFruit}>Change Fruit name</button>
    <Counter/>

    </>
      
    
  )
}

export default App;
