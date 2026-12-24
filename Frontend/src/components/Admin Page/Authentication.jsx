import { useState } from "react";

function Authentication({onLogin}) {
    const [password, setPassword] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();
        onLogin(password);
        setPassword("");
    };
    return (
        <div className="w-full min-h-screen flex justify-center items-center">
            <div className="flex flex-col p-10 rounded-lg text-white bg-[#084ba5] gap-5 text-lg shadow-xl">
                <h2 className="text-2xl text-center">
                    Admin Login
                </h2>
                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                    <input type="password" placeholder="Enter Password" value={password} onChange={(e)=>(setPassword(e.target.value))} className="w-full px-4 py-2 rounded-lg text-white border-2 border-white" />
                    <button className="w-full bg-white text-[#084ba5] py-2 rounded-lg">
                        Submit
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Authentication;