import ProjectCard from './Statistic Card/ProjectCard';
import VisitorsCard from './Statistic Card/VisitorsCard';
function StatisticCard() {
    return (
        <div className="grid grid-cols-2 gap-3 p-3">
            <VisitorsCard />
            <ProjectCard />
            <VisitorsCard />
            <VisitorsCard />
        </div>
    );
}

export default StatisticCard;