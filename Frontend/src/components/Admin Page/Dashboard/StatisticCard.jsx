import AchievementsCard from './Statistic Card/AchievementsCard';
import MessageCard from './Statistic Card/MessageCard';
import ProjectCard from './Statistic Card/ProjectCard';
import VisitorsCard from './Statistic Card/VisitorsCard';
function StatisticCard() {
    return (
        <div className="grid grid-cols-2 gap-3 p-3">
            <VisitorsCard />
            <ProjectCard />
            <AchievementsCard />
            <MessageCard />
        </div>
    );
}

export default StatisticCard;