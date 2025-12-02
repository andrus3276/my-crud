import { Link } from "react-router-dom";
import { useUsers } from "../hooks/useUsers";

const UserItem = ({ user }) => {
  const { deleteUser } = useUsers();
  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-body">
        <h3 className="card-title mb-1">{user.nombre}</h3>
        <p className="card-text text-muted mb-3">{user.email}</p>
        <p className="card-text text-muted mb-3">{user.ciudad}</p>
        <div className="d-flex justify-content-center gap-2">
                 <Link to={`/edit-user/${user.id}`} className="btn btn-primary">
          Editar
        </Link>
        <button onClick={() => deleteUser(user.id)} className="btn btn-sm btn-danger ">Eliminar</button>

        </div>
   
      </div>
    </div>
  );
};

export default UserItem;
