import { Outlet } from "react-router-dom";
import Button from "../../components/Button";
import { useAuth } from "../../security/AuthContext";

function Users(){
    const { logout } = useAuth();

    return(
        <div className="container">
            <h1>Lista de Usuarios</h1>

            <div className="logout">
                <Button
                    type="secondary"
                    text="Cerrar sesion"
                    action={logout}
                />
            </div>

            <div>
                <Outlet/>
            </div>
        </div>
    )
}

export default Users;