import { useState } from "react";
import {z} from "zod";
const schema = z.object({
    name : z.string().min(2),
    email : z.string().email(),
});
function AddUserForm({addUser}){
    const [form,setForm]= useState({name: " " , email : " "});
    const [error,setError] = useState( " ");
    const handleSubmit = (e) =>{
        e.preventDefault();
        const result = schema.safeParse(form);
        if(!result.success){
            setError("Invalid Input");
            return;
    }
    addUser(form);
    setForm({ name : " " , email: " "});
    setError(" ");
};
return(
    <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={form.name}onChange={(e)=>setForm({...form,name: e.target.value})
        }
        />
        <input placeholder="Email" value={form.email} onChange={(e)=>setForm({...form,email: e.target.value})
        }
        />
        <button type="submit">Add User</button>
        {error && <p style={{color : "red"}}>{error}</p>}
    </form>
);
}
export default AddUserForm;