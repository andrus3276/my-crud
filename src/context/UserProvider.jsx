import { useState, useCallback } from "react";
import { UserContext } from "./UserContext";
import Usuarios from "../data/Usuarios.json";

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState(Usuarios || []);

  const addUser = useCallback((userData) => {
    const newUser = { id: Date.now(), ...userData };
    setUsers((prev) => [...prev, newUser]);
  }, []);

  const updateUser = useCallback((id, userData) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, ...userData } : u)),
    );
  }, []);

  const deleteUser = useCallback((id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  }, []);

  return (
    <UserContext.Provider value={{ users, addUser, updateUser, deleteUser }}>
      {children}
    </UserContext.Provider>
  );
};
