import { useState } from "react";
import DevelopmentSample from "../../assets/WorkGallery/Development WorkGallery/Development WorkGallery Sample.png";
import NetworkingSample from "../../assets/WorkGallery/Networking WorkGallery/Networking WorkGallery Sample.png";
import CyberSample from "../../assets/WorkGallery/Cyber WorkGallery/Cyber WorkGallery Sample.png";
import SocialSample from "../../assets/WorkGallery/Social WorkGallery/Social WorkGallery Sample.png";
import { useNavigate } from "react-router";

function WorkGallery() {
    const [workType, setWorkType] = useState("Development");
    const navigate = useNavigate();
    return (
        <div className="flex flex-col gap-3 w-full bg-[#084ba5] rounded-lg p-2 text-white justify-center items-center">
            <h1 className="text-center font-bold text-4xl md:text-6xl">Work Gallery</h1>
            <div>
                <ul className="flex flex-wrap justify-center inline-flex gap-2 text-sm md:text-xl md:mt-2">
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
            <div className="flex flex-col bg-white text-[#084ba5] p-2 rounded-lg">
                <div className="p-2 rounded-lg">
                    <img src={workType === "Development" ? DevelopmentSample : workType === "Networking" ? NetworkingSample : workType === "Cyber" ? CyberSample : workType === "Social" ? SocialSample : ""} alt="Invalid work type" className="border-3 border-[#084ba5] rounded-lg p-0.5 md:border-5"/>
                </div>
                <div className="flex flex-col items-center text-center text-2xl md:text-6xl gap-2 md:gap-5">
                    <h3>{workType} Sample Work</h3>
                    <button className="w-fit p-2 bg-[#084ba5] rounded-lg text-white text-xl md:text-3xl cursor-pointer" onClick={() => navigate("/work")}>View More</button>
                </div>
            </div>
        </div>
    );
}

export default WorkGallery;