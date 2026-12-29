import AchievementHeader from "./Achievements/AchievementHeader";
import AchievementStatistics from "./Achievements/AchievementStatistics";

function Achievements() {
    return (
        <div className="w-full flex flex-col items-stretch justify-start p-2 gap-3">
            <AchievementHeader />
            <AchievementStatistics />
        </div>
    );
}
export default Achievements;