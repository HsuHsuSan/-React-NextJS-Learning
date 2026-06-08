import { useState } from "react";
function Form(){
    const[name,setname]=useState(" ");
    const handlesubmit=(e)=>{
        e.preventDefault();
        console.log(name);
    }
    return(
        
    <form onSubmit={handlesubmit}>
        
    <input type="text" value={name} onChange={(e)=> setname(e.target.value)}/>
    <button>Submit</button>
    </form>
    );

}
export default Form;