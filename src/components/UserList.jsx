import UserCard from "./UserCard";
function UserList({users}){
    return(
        <div>
            {users.length === 0?
            (<p>No user found</p>):
            (
                users.map((user,index) =>
                (
                    <UserCard key={index} user={user} />
                ))
            )}
        </div>
    );
};
export default UserList;