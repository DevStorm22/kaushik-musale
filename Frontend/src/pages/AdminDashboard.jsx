import { use, useState } from "react";
import Authentication from "../components/Admin Page/Authentication";
import Topbar from "../components/Admin Page/Topbar";
import Sidebar from "../components/Admin Page/SIdebar";
import Mainbar from "../components/Admin Page/Mainbar";

function AdminDashboard() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [selectedPage, setSelectedPage] = useState("D");
    const handleLogin = (password) => {
        password === "jagadamb" ? setIsAuthenticated(true) : alert("Password Incorrect");
    };
    const handleLogout = () => {
        setIsAuthenticated(false);
    };
    return (
        <div>
            {
                isAuthenticated ? (
                    <div className="gap-2 flex flex-col">
                        <Topbar onLogout={handleLogout} />
                        <div className="flex gap-2">
                            <Sidebar selected={selectedPage} onSelected={setSelectedPage} />
                            <Mainbar selectedPage={selectedPage} />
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