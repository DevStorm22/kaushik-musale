import AchievementsCard from './Statistic Card/AchievementsCard';
import MessageCard from './Statistic Card/MessageCard';
import ProjectCard from './Statistic Card/ProjectCard';
import VisitorsCard from './Statistic Card/VisitorsCard';
function StatisticCard() {
    return (
        <div className="flex flex-col p-3 justify-between gap-3 bg-white text-[#084ba5] rounded-lg">
            <h1 className="text-3xl font-bold">Statistic Card</h1>
            <div className="grid grid-cols-2 gap-3">
                <VisitorsCard />
                <ProjectCard />
                <AchievementsCard />
                <MessageCard />
            </div>
        </div>
    );
}

export default StatisticCard;