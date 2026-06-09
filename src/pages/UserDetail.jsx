import { useParams } from "react-router-dom";

function UserDetail(){
    const {id} = useParams();
    return(
        <div>
            <h1>User Detail Page</h1>
            <p>User ID : {id}</p>
        </div>
    );
}
export default UserDetail;