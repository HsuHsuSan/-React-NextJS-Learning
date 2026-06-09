import { useState } from "react";
import UserList from "../components/UserList";
import AddUserForm from "../components/AddUserForm";
function Home(){
    const[users,setUsers]=useState([" "]);
    const addUser = (user)=>{
        setUsers([...users, user]);
    };
    return(
        <div>
            <h1>That is home page</h1>
            <AddUserForm addUser={addUser}/>
            <UserList users={users}/>
        </div>
    );
}
export default Home;