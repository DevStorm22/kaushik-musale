import { useState } from "react";
import AnalyticsHeader from "./Analytics/AnalyticsHeader";
import DateRangeAndFilters from "./Analytics/DateRangeAndFilters";
import KeyPerformanceIndicators from './Analytics/KeyPerformanceIndicators';
import MostViewedPages from "./Analytics/MostViewedPages";
import RecentVisitorActivity from "./Analytics/RecentVisitorActivity";
import TrafficSourcesAndDevices from './Analytics/TrafficSourcesAndDevices';
import WebsiteTrafficOverview from "./Analytics/WebsiteTrafficOverview";

function Analytics() {
    const [dateRange, setDateRange] = useState("today");
    return (
        <div className="flex flex-col w-full gap-3 p-3">
            <AnalyticsHeader />
            <KeyPerformanceIndicators />
            <DateRangeAndFilters onRangeChange={setDateRange} />
            <WebsiteTrafficOverview dateRange={dateRange} />
            <TrafficSourcesAndDevices />
            <MostViewedPages />
            <RecentVisitorActivity />
        </div>
    );
}

export default Analytics;