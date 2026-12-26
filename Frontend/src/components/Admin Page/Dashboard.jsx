import AnalyticsAndQuickOverview from "./Dashboard/AnalyticsAndQuickOverview";
import DashboardHeader from "./Dashboard/DashboardHeader";
import StatisticCard from "./Dashboard/StatisticCard";
import RecentActivity from './Dashboard/RecentActivity';

function Dashboard() {
    return (
        <div className="w-full flex flex-col items-stretch justify-start p-2 gap-3">
            <DashboardHeader />
            <StatisticCard />
            <AnalyticsAndQuickOverview />
            <RecentActivity />
        </div>
    );
}
export default Dashboard;