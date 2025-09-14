import React from "react";

function smp(props){
    return(
        <>
        <h1>{ props.name}</h1>
        <h1>{ props.age}</h1>
        <h1> { props.dob}</h1>
        <h1>{ props.adrs}</h1>
        <h1>{ props.phn}</h1>
        <button>{props.bt}</button>
        </>
        
    )
}

function bt(props){
    return(
        <button>{props.bt}</button>
    )
}
export default smp
// export default bt