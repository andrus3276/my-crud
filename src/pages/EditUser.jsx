import { useNavigate, useParams } from "react-router-dom";
import { useUsers } from "../hooks/useUsers";
import UserForm from "../components/UserForm";

const EditUser = () => {
  const { users, updateUser } = useUsers();
  const { id } = useParams();
  const navigate = useNavigate();

  const user = users.find((u) => u.id === Number(id));
  if (!user) return <p>Usuario no encontrado</p>;

  const handleSubmit = (data) => {
    updateUser(Number(id), data);
    navigate("/users");
  };

  return (
    <div>
      <h2>Editar Usuario</h2>
      <UserForm initialData={user} onSubmit={handleSubmit} />
    </div>
  );
};

export default EditUser;
