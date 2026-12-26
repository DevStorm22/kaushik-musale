import AnalyticsHeader from "./Analytics/AnalyticsHeader";
import DateRangeAndFilters from "./Analytics/DateRangeAndFilters";
import KeyPerformanceIndicators from './Analytics/KeyPerformanceIndicators';
import MostViewedPages from "./Analytics/MostViewedPages";
import RecentVisitorActivity from "./Analytics/RecentVisitorActivity";
import TrafficSourcesAndDevices from './Analytics/TrafficSourcesAndDevices';

function Analytics() {
    return (
        <div>
            <AnalyticsHeader />
            <DateRangeAndFilters />
            <KeyPerformanceIndicators />
            <TrafficSourcesAndDevices />
            <MostViewedPages />
            <RecentVisitorActivity />
        </div>
    );
}
export default Analytics;