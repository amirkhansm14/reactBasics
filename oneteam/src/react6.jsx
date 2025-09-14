import React from "react";
function smp(){
    function insmp(event){
        console.log("input value : ",event.target.value)
    }
    return(
        <input type="text" onChange={insmp}/>
    )
}
export default smp