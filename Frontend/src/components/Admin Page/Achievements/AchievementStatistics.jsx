import AwardAndRecognition from "./Achievement Statistics/AwardAndRecognition";
import Certifications from "./Achievement Statistics/Certifications";
import Published from "./Achievement Statistics/Published";
import TotalAchievement from "./Achievement Statistics/TotalAchievements";

function AchievementStatistics() {
    return (
        <div className="flex flex-col bg-white gap-3 p-3 rounded-lg text-[#084ba5]">
            <h1 className="text-3xl font-bold">Achievements Statics</h1>
            <div className="grid grid-cols-2 gap-3">
                <TotalAchievement />
                <AwardAndRecognition />
                <Certifications />
                <Published />
            </div>
        </div>
    );
}

export default AchievementStatistics;