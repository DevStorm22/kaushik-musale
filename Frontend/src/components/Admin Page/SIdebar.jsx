import dashboard from "../../assets/Admin/dashboard.png"
import analysis from "../../assets/Admin/analysis.png"
import project from "../../assets/Admin/project.png"
import achievement from "../../assets/Admin/badge.png"
import testimonial from "../../assets/Admin/review.png"
import contact from "../../assets/Admin/contact.png"
import setting from "../../assets/Admin/settings.png"
import { useState } from "react"
function Sidebar() {
    const [selected, onSelected] = useState("D")
    const sidebarOptions = [
        {title: "Dashboard", icon: dashboard, value: "D",},
        {title: "Analytics", icon: analysis, value: "AN",},
        {title: "Projects", icon: project, value: "P",},
        {title: "Achievements", icon: achievement, value: "AC",},
        {title: "Testimonials", icon: testimonial, value: "T",},
        {title: "Contacts", icon: contact, value: "C",},
        {title: "Settings", icon: setting, value: "S",},
    ];
    return (
        <div className="flex flex-col w-[25%] bg-[#084ba5] p-3 rounded-lg gap-3">
            <h1 className="text-3xl font-bold">
                <span className="text-white">Dev</span>
                <span className="text-[#90D5FF]">Storm</span>
            </h1>
            <div className="flex flex-col gap-3">
                {
                    sidebarOptions.map((option, index) => (
                        <button key={index} className={`flex gap-3 text-white items-center p-3 hover:bg-[#90D5FF] rounded-lg ${selected === option.value ? "bg-[#90D5FF]" : ""}`} onClick={() => (onSelected(option.value))}>
                            <img src={option.icon} alt={option.title} className="size-8"/>
                            <p className="text-2xl">{option.title}</p>
                        </button>
                    ))
                }
            </div>
        </div>
    );
}

export default Sidebar;