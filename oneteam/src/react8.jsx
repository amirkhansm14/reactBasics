import React from "react";
function vl(){
    function vln(a){
        alert(`hello,${a}`)
    }
    return(
       
        <>
        <input type="text" id="inp"/>
        <button onClick={()=> vln(document.getElementById("inp").value)}>onSubmit</button>
        </>
        
    )
}
export default vl