import { useNavigate } from "react-router-dom"

function Login(){
    const navigate = useNavigate();
    const btn = ()=>{
        navigate("/");
    };
    return(
        <div>
            <h1>Login Page</h1>
            <button onClick={btn} >Login</button>
        </div>
    )
}
export default Login;