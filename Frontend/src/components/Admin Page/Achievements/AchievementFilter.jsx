import { useState } from "react";

function AchievementFilters() {
    const [achievementType, setAchievementType] = useState("All");
    return (
        <div className="flex flex-col p-3 justify-between gap-3 bg-white text-[#084ba5] rounded-lg">
            <h1 className="text-3xl font-bold">Achievement Filters</h1>
            <div>
                <ul className="flex flex-wrap justify-center inline-flex gap-2 text-sm md:text-xl md:mt-2">
                    <li>
                        <button onClick={() => setAchievementType("All")} className={`${achievementType === "All" ? "bg-[#084ba5] text-white" : ""} rounded-3xl cursor-pointer px-3 py-1 border-2 hover:border-white hover:bg-[#084ba5] hover:text-white`}>All</button>
                    </li>
                    <li>
                        <button onClick={() => setAchievementType("Awards")} className={`${achievementType === "Awards" ? "bg-[#084ba5] text-white" : ""} rounded-3xl cursor-pointer px-3 py-1 border-2 hover:border-white hover:bg-[#084ba5] hover:text-white`}>Awards</button>
                    </li>
                    <li>
                        <button onClick={() => setAchievementType("Certifications")} className={`${achievementType === "Certifications" ? "bg-[#084ba5] text-white" : ""} rounded-3xl cursor-pointer px-3 py-1 border-2 hover:border-white hover:bg-[#084ba5] hover:text-white`}>Certifications</button>
                    </li>
                    <li>
                        <button onClick={() => setAchievementType("Competitions")} className={`${achievementType === "Competitions" ? "bg-[#084ba5] text-white" : ""} rounded-3xl cursor-pointer px-3 py-1 border-2 hover:border-white hover:bg-[#084ba5] hover:text-white`}>Competitions</button>
                    </li>
                    <li>
                        <button onClick={() => setAchievementType("Leadership")} className={`${achievementType === "Leadership" ? "bg-[#084ba5] text-white" : ""} rounded-3xl cursor-pointer px-3 py-1 border-2 hover:border-white hover:bg-[#084ba5] hover:text-white`}>Leadership</button>
                    </li>
                </ul>
            </div>
        </div>
    );
}

export default AchievementFilters;