import ChartSection from "./Analytics and Quick Overview/ChartSection";
import OverviewTypes from "./Analytics and Quick Overview/OverviewTypes";

function AnalyticsAndQuickOverview() {
    return (
        <div className="flex gap-3 p-3">
            <ChartSection />
            <OverviewTypes />
        </div>
    );
}

export default AnalyticsAndQuickOverview;