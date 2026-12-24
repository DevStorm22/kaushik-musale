import { useState } from "react";
import Authentication from "../components/Admin Page/Authentication";

function AdminDashboard() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const handleLogin = (password) => {
        password === "jagadamb" ? setIsAuthenticated(true) : alert("Password Incorrect");
    }
    return (
        <div>
            {isAuthenticated ? <h1>Welcome</h1> : <Authentication onLogin = {handleLogin} />}
        </div>
    );
}

export default AdminDashboard;