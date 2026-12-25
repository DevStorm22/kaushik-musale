import { useState } from "react";
import Authentication from "../components/Admin Page/Authentication";
import Topbar from "../components/Admin Page/Topbar";
import Sidebar from './../components/Admin Page/SIdebar';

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
                    <div>
                        <Topbar onLogout={handleLogout} />
                        <div className="flex gap-2">
                            <Sidebar />
                        </div>
                    </div>
                ) : (
                    <Authentication onLogin={handleLogin} />
                )
            }
        </div>
    );
}

export default AdminDashboard;