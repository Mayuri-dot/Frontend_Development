import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import User from './User'
function App() {

  // let userName="Mayuri";
  // let age=30;
  let userObj={name:"Mayuri",age:30}

  
  
  return (
    <>
    <h1>React Props</h1>
    <User user={userObj} />
    

    </>
      
    
  )
}

export default App;
