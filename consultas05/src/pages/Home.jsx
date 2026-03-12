import { useNavigate, Link } from "react-router-dom";
import Button from "../components/Button";

function Home() {
    const navigate = useNavigate();

    return (
        <div className="container">
            <h1>BIENVENIDO</h1>
            <Button type="primary" 
                text="continuar" 
                action={() => navigate("/login")} 
            />
        </div>
    );
}

export default Home;