import { useNavigate } from "react-router-dom";

function UserCard({user}){
    const navigate = useNavigate();

    return(
        <div onClick={()=>navigate(`/user/${user.name}`)}>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
        </div>
    );
};
export default UserCard;