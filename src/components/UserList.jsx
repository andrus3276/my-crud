import { useUsers } from "../hooks/useUsers";
import UserItem from "./UserItem";

const UserList = () => {
  const { users } = useUsers();

  return (
    <div>
      {users.length === 0 ? (
        <p>No hay usuarios.</p>
      ) : (
        users.map((user) => <UserItem key={user.id} user={user} />)
      )}
    </div>
  );
};

export default UserList;
