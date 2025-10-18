import { useState } from "react";

const Numbers = () => {
    const [number, setNumber] = useState(0);
    
    function alterValue(value){
        setNumber(prev => prev + value);
    }

    return (
        <>
            <div style={{ display: "flex", gap: "10px" }} >
                <button onClick={()=>alterValue(1)}>Increment</button>
                <div id="value">{number}</div>
                <button onClick={()=>alterValue(-1)}>Decrement</button>
            </div>
        </>
    )
}

export default Numbers