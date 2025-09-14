import React from "react";
function con(){
    function pr(){
        console.log("button clicked")
    }
    return(
        <button on onClick={pr}> okay</button>
    )
}
export default con