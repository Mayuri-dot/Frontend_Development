import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  return (
    <>
    <h1>First Component</h1>
    <Fruit/>
    <Operations/>
    </>
      
    
  )
}
const userObj={
  name:"mayuri",
  email:"sahoo@gmail.com"
}

const userArray=["peter","shiv"]
function sum(a,b){
   return a+b

}

let x=10;
let y=20;

const fruit=(name)=>{
  alert(name)
}



function Fruit() {

  return (
    
      <h1>Grapes is my fav fruit</h1>
    
  )
}

function Operations() {

  return (

    <>
    <h1>{sum(10,20)}</h1>
    <h1>{x*y}</h1>
    <h1>{userObj.name }</h1>
    <h1>{userArray[0]}</h1>
    <button>onClick={()=>fruit("banana")}</button>
    </>
    
      
    
  )
}


export default App



States:
Need to import
 import { useState } from 'react'

diff between Var vs states
Both store the data acts like container but whenever data is changed Component rerender automatically in case of states to be visible in UI but in variable it does not happen.
.where USE is used all are hooks like useeffect

Read: desturucturing
  const[Fruit,setFruit] = useState("Apple");
  Fruit -store the initial valused like apple
  setfruit-store the updated values

Counter:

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


Conter.jsx:

import { useState } from "react"

const Counter = () =>{

    const [count, setCount] = useState(0)

    return(
        <div>
            <h1>counter:{count}</h1>
            <button onClick={() => setCount(count + 1)}>update counter</button>
            <button onClick={() => setCount(count - 1)}>Reverse count</button>
        </div>
    )
}

export default Counter

3rd
___________

Toggle or Hide and show functionality:
 Steps:
define stste->update  state on button click->add conditional logic->Hide and show component

import { useState } from "react";
import OnUser from "./assets/OnUser";
import OffUser from "./assets/OffUser";

function Toggle(){

    const [display,setDisplay] = useState(true)

    return(
        <>
        <h1>Handel Toggle</h1>
        <button onClick={()=>setDisplay(!display)}>Toggle</button>
        {/* {
            display?<h1>Toggle ON</h1>:<h1>Toggle OFF</h1>
        }
         */}

         {
            display?<OnUser/>:<OffUser/>    
         }
        
        </>
    )
}

export default Toggle;

function OnUser(){
    return(
        <>
        <h1>Hey I am ON</h1>
        
        </>
    )
}

export default OnUser;

function OffUser(){
    return(
        <>
        <h1>Hey I am OFF</h1>
        
        </>
    )
}
export default OffUser;


PROPS:
_______________
transfer data from one components to another

ex1:
function User({name,age}){
    return(

        <div>
             <h1>{name}</h1>
             <h2>{age}</h2>


        </div>
 )





}
export default User;

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import User from './User'
function App() {
  
  let userName="Mayuri";
  let age=30;

  

  return (
    <>
    <h1>React Props</h1>
    <User name={userName} age={age}/>
    

    </>
      
    
  )
}

export default App;

Props with object:
function User({user}){
    return(

        <div>
             <h1>{user.name}</h1>
             <h2>{user.age}</h2>


        </div>


           




    )





}
export default User;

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

Read:
Default props
Controlled component vs uncontrolled component

Controlled Component:
___________________________

A controlled component is a form whose input fiels value is controlled by React state.

How it works:
 >store the input field value in state
 >Use Change Handler with input field- onChangeHandeler(event) - onChange={(event) =>   setUsername(event.target.value)}
 >Value attribute attached with state -          value={username} username is state

Hnadel checkbox:
_______________________

import { useState } from "react";

function Checkbox(){

    const[skill,setSkill]=useState([]);
    const handelSkills= (event)=>{
        console.log(event.target.value,event.target.checked)
        if(event.target.checked){
            setSkill(...skill,event.target.value)
        }
        else{
            setSkill([...handelSkills.filter((item)=>item!=event.target.value)])
        }
            

    }



    return(
        <>
        <h1>Select your skill</h1>
        <input type="checkbox" onChange={handelSkills} id="php" value="php" />
        <label htmlFor="php">PHP</label>
        <br></br>

        <input type="checkbox" onChange={handelSkills} id="java" value="java"/>
        <label htmlFor="java">JAVA</label>
        <br></br>

        <input type="checkbox" onChange={handelSkills} id="PYTHON" value="PYTHON" />
        <label htmlFor="php">PYTHON</label>
        <br></br>
        
        
        </>
    )
}
export default Checkbox;


HANDEL RADIO BUTTON:
_______________________
Make Radio button
Get Radio button value in state
Default selection of Radio button - checked={gender =='male'}

import { useState } from "react";

function Radio_Dropdown(){
    const[gender,setGender]=useState('')
    return(

        <>
        <h1>Handel Radio button and Dropdown</h1>
        <h4>Select Gender</h4>
        {/* Here name hould be same other wise both the element will be selected */}
        <input type="radio" value={"male"} onChange={(event)=>setGender(event.target.value)} name="Gender" id="male"/>
        <label>Male</label>
        <input type="radio" value={"female"} onChange={(event)=>setGender(event.target.value)} name="Gender" id="female"/>
        <label>Female</label>

        <h2>Slected Gender is: {gender}</h2>


        
        
        
        </>


          


    )
}

export default Radio_Dropdown;

HANDEL DROPDOWN:
__________________
Make Dropdown
get Dropdown value in states
default selection in dropdown -use defaultValue="bbsr" inside select tag

nb:priority will be provided to defaultVlue if statevalue and default value both will be provided

  const[city,setCity]= useState("delhi")

<h1>SELECT CITY:</h1>
      <select  onChange={(event)=>setCity(event.target.value)}>
        <option value="noida">Noida</option>
        <option value="gurgao">Gurgao</option>
        <option value="bbsr">BBSR</option>
      </select>
























