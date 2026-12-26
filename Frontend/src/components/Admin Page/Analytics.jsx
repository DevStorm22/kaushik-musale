import AnalyticsHeader from "./Analytics/AnalyticsHeader";
import DateRangeAndFilters from "./Analytics/DateRangeAndFilters";
import KeyPerformanceIndicators from './Analytics/KeyPerformanceIndicators';
import TrafficSourcesAndDevices from './Analytics/TrafficSourcesAndDevices';

function Analytics() {
    return (
        <div>
            <AnalyticsHeader />
            <DateRangeAndFilters />
            <KeyPerformanceIndicators />
            <TrafficSourcesAndDevices />
        </div>
    );
}
export default Analytics;