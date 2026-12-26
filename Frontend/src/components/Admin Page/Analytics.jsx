import AnalyticsHeader from "./Analytics/AnalyticsHeader";
import DateRangeAndFilters from "./Analytics/DateRangeAndFilters";
import KeyPerformanceIndicators from './Analytics/KeyPerformanceIndicators';
import MostViewedPages from "./Analytics/MostViewedPages";
import TrafficSourcesAndDevices from './Analytics/TrafficSourcesAndDevices';

function Analytics() {
    return (
        <div>
            <AnalyticsHeader />
            <DateRangeAndFilters />
            <KeyPerformanceIndicators />
            <TrafficSourcesAndDevices />
            <MostViewedPages />
        </div>
    );
}
export default Analytics;