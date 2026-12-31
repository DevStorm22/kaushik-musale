import { useEffect, useState } from 'react';
import AchievementsCard from './Statistic Card/AchievementsCard';
import MessageCard from './Statistic Card/MessageCard';
import ProjectCard from './Statistic Card/ProjectCard';
import VisitorsCard from './Statistic Card/VisitorsCard';
import { getDashboardStatistics } from "../../../services/DashboardService";
function StatisticCard() {
    const [statistics, setStatistics] = useState({
        totalVisitors: null,
        totalProjects: 0,
        totalAchievments: 0,
        newMessages: 0,
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchStatistics = async () => {
            try {
                const response = await getDashboardStatistics();
                setStatistics(response.data);
            } catch (error) {
                setError("Unable to fetch dashboard statistics");
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchStatistics();
    }, []);
    
    return (
        <div className="flex flex-col p-3 justify-between gap-3 bg-white text-[#084ba5] rounded-lg">
            <h1 className="text-3xl font-bold">Statistic Card</h1>
            {
                loading ? (
                    <p>Loading statistics....</p>
                ) : error ? (
                    <p className="text-red-600">{error}</p>
                ) : (
                    <div className="grid grid-cols-2 gap-3">
                        <VisitorsCard totalVisitors={statistics.totalVisitors} />
                        <ProjectCard totalProjects={statistics.totalProjects} />
                        <AchievementsCard totalAchievments={statistics.totalAchievments} />
                        <MessageCard newMessages={statistics.newMessages} />
                    </div>
                )
            }
        </div>
    );
}

export default StatisticCard;