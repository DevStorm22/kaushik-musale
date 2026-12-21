import { useState } from "react";
import AllProject from "../components/Work Page/AllProject";
import CybersecurityProject from "../components/Work Page/CybersecurityProject";
import FullStackDevelopmentProject from "../components/Work Page/FullStackDevelopmentProject";
import SocialMediaProject from "../components/Work Page/SocialMediaProject";
import NetworkingProject from '../components/Work Page/NetworkingProject';

function Work() {
    const [optionValue, setOptionValue] = useState("A");
    return (
        <div className="flex flex-col gap-3">
            <ul className="flex gap-2 bg-[#084ba5] rounded-lg p-3 text-white">
                <li>
                    <button onClick={() => (setOptionValue("A"))} className={`${optionValue === "A" ? "bg-white text-[#084ba5]" : ""} text-2xl p-2 hover:bg-white hover:text-[#084ba5] rounded-lg cursor-pointer`}>
                        All Projects
                    </button>
                </li>
                <li>
                    <button onClick={() => (setOptionValue("FS"))} className={`${optionValue === "FS" ? "bg-white text-[#084ba5]" : ""} text-2xl p-2 hover:bg-white hover:text-[#084ba5] rounded-lg cursor-pointer`}>
                        Full Stack Development
                    </button>
                </li>
                <li>
                    <button onClick={() => (setOptionValue("CN"))} className={`${optionValue === "CN" ? "bg-white text-[#084ba5]" : ""} text-2xl p-2 hover:bg-white hover:text-[#084ba5] rounded-lg cursor-pointer`}>
                        Computer Networking
                    </button>
                </li>
                <li>
                    <button onClick={() => (setOptionValue("CS"))} className={`${optionValue === "CS" ? "bg-white text-[#084ba5]" : ""} text-2xl p-2 hover:bg-white hover:text-[#084ba5] rounded-lg cursor-pointer`}>
                        Cyber Security
                    </button>
                </li>
                <li>
                    <button onClick={() => (setOptionValue("SM"))} className={`${optionValue === "SM" ? "bg-white text-[#084ba5]" : ""} text-2xl p-2 hover:bg-white hover:text-[#084ba5] rounded-lg cursor-pointer`}>
                        Social Media Management
                    </button>
                </li>
            </ul>
            <div className="flex flex-col gap-3">
                {optionValue === "FS" ? <FullStackDevelopmentProject /> : optionValue === "CN" ? <NetworkingProject /> : optionValue === "CS" ? <CybersecurityProject /> : optionValue === "SM" ? <SocialMediaProject /> : optionValue === "A" ? <AllProject /> : ""}
            </div>
        </div>
    );
}

export default Work;