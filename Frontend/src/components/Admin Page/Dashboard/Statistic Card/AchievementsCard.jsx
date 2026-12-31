import Achievements from "../../../../assets/Admin/badge.png";
function AchievementsCard({totalAchievemet}) {
    return (
        <div className="flex flex-col gap-2 text-white bg-[#084ba5] p-3 rounded-lg">
            <div className="flex justify-between">
                <div className="text-lg">Achievements</div>
                <div>
                    <img src={Achievements} className="size-8" alt="Visitors" />
                </div>
            </div>
            <div className="text-3xl font-bold">{totalAchievemet}</div>
            <div className="text-xl">Total achievements, awards, and recognitions added to your profile.</div>
        </div>
    );
}

export default AchievementsCard;