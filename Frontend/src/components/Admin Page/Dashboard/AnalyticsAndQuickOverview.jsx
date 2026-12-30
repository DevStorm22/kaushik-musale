import ChartSection from "./Analytics and Quick Overview/ChartSection";
import OverviewTypes from "./Analytics and Quick Overview/OverviewTypes";

function AnalyticsAndQuickOverview() {
    return (
        <div className="flex flex-col p-3 justify-between gap-3 bg-white text-[#084ba5] rounded-lg">
            <h1 className="text-3xl font-bold">Analytics and Quick Overview</h1>
            <div className="flex gap-3">
                <ChartSection />
                <OverviewTypes />
            </div>
        </div>
    );
}

export default AnalyticsAndQuickOverview;