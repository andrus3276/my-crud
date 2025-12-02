import { useState } from "react";
/*  Componente de formulario para crear usuarios */
const UserForm = ({ initialData = {}, onSubmit }) => {
  // Estados controlados, inicializados con valores de initialData
  const [nombre, setName] = useState(initialData?.nombre ?? "");
  const [email, setEmail] = useState(initialData?.email ?? "");
  const [ciudad, setCiudad] = useState(initialData?.ciudad ?? "");  

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nombre.trim() || !email.trim() || !ciudad.trim()) {
      alert("Campos obligatorios");
      return;
    }
    onSubmit({ nombre, email, ciudad });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="card p-3"
    >
      <div className="mb-3">
          <label className="form-label">Nombre</label>
      <input
        type="text"
        className="form-label"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setName(e.target.value)}
      />

      </div>

      <div>
          <label className="form-label">Email</label> 
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      
      </div>

      <div>
          <label className="form-label">Ciudad</label>
      <input
        type="text"
        placeholder="Ciudad"
        value={ciudad}
        onChange={(e) => setCiudad(e.target.value)}
      />  
      
      </div>
    
      
  
      <button className="btn btn-outline-primary" type="submit">Guardar</button>
    </form>
  );
};

export default UserForm;

