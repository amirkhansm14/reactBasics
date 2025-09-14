import React from "react";
import Table from './react13'
function messi(){
    const players=[{id:"10",name:"messi",email:"lm10@gmail.com"},
                    {id:"7",name:"ronaldo",email:"cr7@gmail.com"},
                    {id:"11",name:"neymar",email:"njr11@gmail.com"}
    ]
    return <Table i={players}/>
}
export default messi