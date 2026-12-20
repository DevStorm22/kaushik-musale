import { useState } from "react";
import AllProject from "../components/Work Page/AllProject";
import CybersecurityProject from "../components/Work Page/CybersecurityProject";
import FullStackDevelopmentProject from "../components/Work Page/FullStackDevelopmentProject";
import SocialMediaProject from "../components/Work Page/SocialMediaProject";
import NetworkingProject from '../components/Work Page/NetworkingProject';

function Work() {
    const [optionValue, setOptionValue] = useState("A");
    const options = [
        { label: "All Projects", value: "A", },
        { label: "Full Stack Development", value: "FS", },
        { label: "Computer Networking", value: "CN", },
        { label: "Cyber Security", value: "CS", },
        { label: "Social Media", value: "SM", },
    ];
    return (
        <div className="flex flex-col gap-3">
            <div className="flex gap-2 bg-[#084ba5] rounded-lg p-3">
                {options.map((option, index) => (
                    <button key={index} onClick={() => (setOptionValue(option.value))} className={`text-2xl p-2 text-white hover:bg-white hover:text-[#084ba5] ${optionValue === option.value ? "focus:bg-white focus:text-[#084ba5]" : ""} rounded-lg cursor-pointer`}>
                        {option.label}
                    </button>
                ))}
            </div>
            <div className="flex flex-col gap-3">
                {optionValue === "FS" ? <FullStackDevelopmentProject /> : optionValue === "CN" ? <NetworkingProject /> : optionValue === "CS" ? <CybersecurityProject /> : optionValue === "SM" ? <SocialMediaProject /> : optionValue === "A" ? <AllProject /> : ""}
            </div>
        </div>
    );
}

export default Work;