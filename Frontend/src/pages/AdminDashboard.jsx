import { useState } from "react";
import Authentication from "../components/Admin Page/Authentication";
import Topbar from "../components/Admin Page/Topbar";

function AdminDashboard() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const handleLogin = (password) => {
        password === "jagadamb" ? setIsAuthenticated(true) : alert("Password Incorrect");
    }
    const handleLogout = () => {
        setIsAuthenticated(false);
    }
    return (
        <div>
            {
                isAuthenticated ? (
                    <Topbar onLogout={handleLogout} />
                ) : (
                    <Authentication onLogin={handleLogin} />
                )
            }
        </div>
    );
}

export default AdminDashboard;