import { useAuth } from "../security/authContext";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

function Dashboard() {

    const { logout } = useAuth();
    const navigate = useNavigate();

    return (
        <div className="container">

            <h1>Gestion de usuarios</h1>

            <div className="card">
                <h3>Usuarios</h3>

                <Button
                    type="primary"
                    text="Ver Usuarios"
                    action={() => navigate("/users/list")}
                />
            </div>

            <div className="card">
                <h3>Sesión</h3>

                <Button
                    type="secondary"
                    text="Cerrar Sesión"
                    action={logout}
                />
            </div>

        </div>
    )
}

export default Dashboard;