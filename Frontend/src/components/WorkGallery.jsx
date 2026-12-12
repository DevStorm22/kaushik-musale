import { useState } from "react";
function WorkGallery() {
    const [workType, setWorkType] = useState("Development");

    return (
        <div className="flex flex-col gap-3 w-full bg-[#084ba5] rounded-lg p-2 text-white">
            <h1 className="text-center font-bold text-4xl md:text-6xl">Work Gallery</h1>
            <div className="">
                <ul className="flex flex-wrap justify-center inline-flex gap-2 text-sm md:text-xl">
                    <li>
                        <button onClick={() => setWorkType("Development")} className={`${workType === "Development" ? "bg-white text-[#084ba5]" : ""} rounded-lg py-4 px-2 hover:bg-white hover:text-[#084ba5]`}>Full-Stack Web Development</button>
                    </li>
                    <li>
                        <button onClick={() => setWorkType("Networking")} className={`${workType === "Networking" ? "bg-white text-[#084ba5]" : ""} rounded-lg py-4 px-2 hover:bg-white hover:text-[#084ba5]`}>Computer Networking</button>
                    </li>
                    <li>
                        <button onClick={() => setWorkType("Cyber")} className={`${workType === "Cyber" ? "bg-white text-[#084ba5]" : ""} rounded-lg py-4 px-2 hover:bg-white hover:text-[#084ba5]`}>Cyber Security</button>
                    </li>
                    <li>
                        <button onClick={() => setWorkType("Social")} className={`${workType === "Social" ? "bg-white text-[#084ba5]" : ""} rounded-lg py-4 px-2 hover:bg-white hover:text-[#084ba5]`}>Social Media Management</button>
                    </li>
                </ul>
            </div>
            <div className="flex flex-col bg-white text-[#084ba5] p-3 rounded-lg">
                <div className="bg-[#084ba5] p-2 rounded-lg">
                    <video src=""></video>
                </div>
            </div>
        </div>
    );
}

export default WorkGallery;