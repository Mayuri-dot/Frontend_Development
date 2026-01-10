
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
