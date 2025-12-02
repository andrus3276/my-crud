import { useUsers } from "../hooks/useUsers";
import UserItem from "../components/UserItem";
import { Link } from "react-router-dom";

const Users = () => {
  const { users } = useUsers();

  return (
    <div>
      <h1>Usuarios</h1>
      <Link to="/create-user" className="btn btn-success">
        + Agregar Usuario
      </Link>
      {users.length === 0 ? (
        <div className="alert alert-info">no hay usuarios disponibles</div>
      ) : (
        users.map((u) =>
        <div key={u.id} className="col-12 col-md col-lg ">
        <UserItem  user={u} />

        </div>

        
        ))}
    </div>
  );
};

export default Users;
