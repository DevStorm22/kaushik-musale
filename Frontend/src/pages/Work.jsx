import { useState } from "react";
import AllProject from "../components/Work Page/AllProject";
import CybersecurityProject from "../components/Work Page/CybersecurityProject";
import FullStackDevelopmentProject from "../components/Work Page/FullStackDevelopmentProject";
import SocialMediaProject from "../components/Work Page/SocialMediaProject";
import NetworkingProject from '../components/Work Page/NetworkingProject';

function Work() {
    const [selected, setSelected] = useState("A");
    const options = [
        {title: "All Projects", value: "A", element: <AllProject />, },
        {title: "Full Stack Development", value: "FS", element: <FullStackDevelopmentProject />, },
        {title: "Computer Networking", value: "CN", element: <NetworkingProject />, },
        {title: "Cyber Security", value: "CS", element: <CybersecurityProject />, },
        {title: "Social Media Management", value: "SM", element: <SocialMediaProject />, },
    ];
    const selectedElement = options.find((option) => option.value === selected);
    return (
        <div className="flex flex-col gap-3">
            <div className="flex gap-2 bg-[#084ba5] rounded-lg p-3 text-white">
                {options.map((option, index) => (
                    <div key={index}>
                        <button onClick={() => (setSelected(option.value))} className={`${selected === option.value ? "bg-white text-[#084ba5]" : ""} text-2xl p-2 hover:bg-white hover:text-[#084ba5] rounded-lg cursor-pointer`}>
                            {option.title}
                        </button>
                    </div>
                ))}
            </div>
            {selectedElement.element}
        </div>
    );
}

export default Work;