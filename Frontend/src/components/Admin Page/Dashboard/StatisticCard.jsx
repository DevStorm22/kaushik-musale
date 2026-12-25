import AchievementsCard from './Statistic Card/AchievementsCard';
import ProjectCard from './Statistic Card/ProjectCard';
import VisitorsCard from './Statistic Card/VisitorsCard';
function StatisticCard() {
    return (
        <div className="grid grid-cols-2 gap-3 p-3">
            <VisitorsCard />
            <ProjectCard />
            <AchievementsCard />
            <VisitorsCard />
        </div>
    );
}

export default StatisticCard;