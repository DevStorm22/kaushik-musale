import { useState } from "react";
import Authentication from "../components/Admin Page/Authentication";
import Topbar from "../components/Admin Page/Topbar";

function AdminDashboard() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const handleLogin = (password) => {
        password === "jagadamb" ? setIsAuthenticated(true) : alert("Password Incorrect");
    }
    return (
        <div>
            {
                isAuthenticated ? (
                    <Topbar />
                ) : (
                    <Authentication onLogin={handleLogin} />
                )
            }
        </div>
    );
}

export default AdminDashboard;