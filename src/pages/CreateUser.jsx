import { useNavigate } from "react-router-dom";
import { useUsers } from "../hooks/useUsers";
import UserForm from "../components/UserForm";

const CreateUser = () => {
  const { addUser } = useUsers();
  const navigate = useNavigate();

  const handleSubmit = (data) => {
    addUser(data);
    navigate("/users");
  };

  return (
    <div>
      <h2>Crear Usuario</h2>
      <UserForm onSubmit={handleSubmit} />
    </div>
  );
};

export default CreateUser;
