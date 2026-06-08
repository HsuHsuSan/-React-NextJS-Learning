import React from "react";
import { useState } from "react";
function Student_form(){
    const [name,setname]=useState( " ");
    const [email,setemail]=useState( " ");
    const [subject,setsubject]=useState(" ");
    const Savebtn=(e)=>{
        e.preventDefault();
        setname( " "),
        setemail( " "),
        setsubject( " ");
        console.log(name,email,subject);
    }
    return(
        <>
        <h1>Student Form</h1>
        <form onSubmit={Savebtn}>
            Name :<input type="text" value={name} onChange={(e)=>setname(e.target.value)} placeholder="Enter your name here..."/><br/><br/>
            Email :<input type="text" value={email} onChange={(e)=>setemail(e.target.value)}placeholder="Enter your email"/><br/><br/>
            Subject : {" "}
            <select value={subject} onChange={(e)=>setsubject(e.target.value)}>
                <option>Select Option</option>
                <option>HTML</option>
                <option>CSS</option>
                <option>JS</option>
            </select><br/><br/>
            <button>Save</button>
        </form>
        
        </>
    );
}
export default Student_form;