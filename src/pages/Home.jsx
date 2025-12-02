/*pagina principal del crud */

import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <h1 className="text-center ">Home</h1>
      <p className="lead text-center text-muted">
        Bienvenido a la página principal Usa el menu para navegar y ver los
        usuarios
      </p>
      <div>
        <h2>Instrucciones para mover el proyecto:</h2>
        <p>1. Abre la terminal.</p>
        <p>2. Navega hasta el directorio del proyecto:</p>
        <code>cd C:\Users\andru\my-crud-react</code>
        <p>3. Mueve todos los archivos al directorio actual:</p>
        <code>for /r my-crud-react %i in (*) do move "%i" .</code>
        <p>4. Elimina el directorio vacío:</p>
        <code>rmdir my-crud-react /s /q</code>
      </div>
      <div>
        <h2>Instrucciones para subir el proyecto a GitHub:</h2>
        <p>1. Abre la terminal.</p>
        <p>2. Navega hasta el directorio del proyecto:</p>
        <code>cd C:\Users\andru\my-crud-react</code>
        <p>3. Inicializa un repositorio Git:</p>
        <code>git init</code>
        <p>4. Agrega todos los archivos al repositorio:</p>
        <code>git add .</code>
        <p>5. Realiza un commit de los archivos:</p>
        <code>git commit -m "Initial commit"</code>
        <p>6. Crea una nueva rama llamada "main":</p>
        <code>git branch -M main</code>
        <p>7. Agrega la URL del repositorio remoto:</p>
        <code>git remote add origin &lt;URL_DEL_REPOSITORIO&gt;</code>
        <p>8. Sube los archivos al repositorio remoto:</p>
        <code>git push -u origin main</code>
      </div>
    </div>
  );
};

export default Home;
