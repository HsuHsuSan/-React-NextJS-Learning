import { useEffect, useState } from "react";

function CounterApp(){
    const [ count , setcount]=useState(0);
useEffect(()=>{
    console.log("count updated !" );
},[count]);
useEffect(()=>{
    return()=>{
        console.log("Unmounted");
    };
},[]);
return(
    <div>
          <h1>Count</h1>
          <h2>{count}</h2>
        <button onClick={()=>setcount(count+1)}>Click</button>
        <p>{count>=5?"High count" : "Low count"}</p>
    </div>
)
}
export default CounterApp;