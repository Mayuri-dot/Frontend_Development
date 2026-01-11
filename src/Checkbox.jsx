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