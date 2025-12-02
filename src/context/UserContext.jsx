import { createContext } from "react";

// Exportamos solo el contexto desde este archivo para que Fast Refresh
// no muestre la advertencia. El proveedor (UserProvider) se mueve a
// `src/context/UserProvider.jsx`.
export const UserContext = createContext();
