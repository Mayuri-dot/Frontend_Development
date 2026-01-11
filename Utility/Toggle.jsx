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