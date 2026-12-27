import { useState } from "react";

function ProjectFilters() {
    const [workType, setWorkType] = useState("All");
    return (
        <div className="flex flex-col p-3 justify-between gap-3 bg-white text-[#084ba5] rounded-lg">
            <h1 className="text-3xl font-bold">Project Filters</h1>
            <div>
                <ul className="flex flex-wrap justify-center inline-flex gap-2 text-sm md:text-xl md:mt-2">
                    <li>
                        <button onClick={() => setWorkType("All")} className={`${workType === "All" ? "bg-[#084ba5] text-white" : ""} rounded-3xl cursor-pointer px-3 py-1 border-2 hover:border-white hover:bg-[#084ba5] hover:text-white`}>All</button>
                    </li>
                    <li>
                        <button onClick={() => setWorkType("Development")} className={`${workType === "Development" ? "bg-[#084ba5] text-white" : ""} rounded-3xl cursor-pointer px-3 py-1 border-2 hover:border-white hover:bg-[#084ba5] hover:text-white`}>Full-Stack Web Development</button>
                    </li>
                    <li>
                        <button onClick={() => setWorkType("Networking")} className={`${workType === "Networking" ? "bg-[#084ba5] text-white" : ""} rounded-3xl cursor-pointer px-3 py-1 border-2 hover:border-white hover:bg-[#084ba5] hover:text-white`}>Computer Networking</button>
                    </li>
                    <li>
                        <button onClick={() => setWorkType("Cyber")} className={`${workType === "Cyber" ? "bg-[#084ba5] text-white" : ""} rounded-3xl cursor-pointer px-3 py-1 border-2 hover:border-white hover:bg-[#084ba5] hover:text-white`}>Cyber Security</button>
                    </li>
                    <li>
                        <button onClick={() => setWorkType("Social")} className={`${workType === "Social" ? "bg-[#084ba5] text-white" : ""} rounded-3xl cursor-pointer px-3 py-1 border-2 hover:border-white hover:bg-[#084ba5] hover:text-white`}>Social Media Management</button>
                    </li>
                </ul>
            </div>
        </div>
    );
}

export default ProjectFilters;