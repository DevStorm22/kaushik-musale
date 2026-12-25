import AnalyticsAndQuickOverview from "./Dashboard/AnalyticsAndQuickOverview";
import DashboardHeader from "./Dashboard/DashboardHeader";
import StatisticCard from "./Dashboard/StatisticCard";

function Dashboard() {
    return (
        <div className="w-full flex flex-col items-stretch justify-start p-2">
            <DashboardHeader />
            <StatisticCard />
            <AnalyticsAndQuickOverview />
        </div>
    );
}
export default Dashboard;