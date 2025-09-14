import React from "react";
function messi(){
    const lm=["messi","neymar","ronaldo","yamal"]
    return(
        <ul>{lm.map(i=><li key={i}>{i} </li>)}</ul>
    )
}
export default messi