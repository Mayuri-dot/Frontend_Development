import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Checkbox from './Checkbox'
import Radio_Dropdown from './Radio_Dropdown'
function App() {

  const[username,setUsername] = useState('');
  const[password,setPassword] = useState('');
  const[email,setEmail] = useState('');

  return (
    <>
      <h1>React Controlled Component</h1>

      <form onSubmit={(e) => e.preventDefault()}>
        <input
          type="text"
          value={username}
           
          placeholder="Enter username"
        />
        <br />

        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Enter password"
        />
        <br />

        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter email"
        />
        <br />

        <button type="button">Click me</button>
        <button
          type="button"
          onClick={() => {
            setEmail('')
            setPassword('')
            setUsername('')
          }}
        >
          Reset
        </button>

        <h3>{username}</h3>
        <h3>{password}</h3>

        <Checkbox/>
        <Radio_Dropdown/>
      </form>
    </>
  )
}

export default App;
