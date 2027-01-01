import { useEffect, useState } from "react";
import AnalyticsHeader from "./Analytics/AnalyticsHeader";
import DateRangeAndFilters from "./Analytics/DateRangeAndFilters";
import KeyPerformanceIndicators from './Analytics/KeyPerformanceIndicators';
import MostViewedPages from "./Analytics/MostViewedPages";
import RecentVisitorActivity from "./Analytics/RecentVisitorActivity";
import TrafficSourcesAndDevices from './Analytics/TrafficSourcesAndDevices';
import WebsiteTrafficOverview from "./Analytics/WebsiteTrafficOverview";
import { getAnalytics } from "../../services/analyticsService";

function Analytics() {
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const gettingAnalytics = async () => {
            try {
                const response = await getAnalytics();
                setAnalytics(response.data);
                setLoading(false);
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false);
            }
        };
        gettingAnalytics();
    }, []);
    return (
        <div className="flex flex-col w-full gap-3 p-3">
            <AnalyticsHeader />
            <DateRangeAndFilters />
            <KeyPerformanceIndicators />
            <WebsiteTrafficOverview analytics={analytics} loading={loading} error={error} />
            <TrafficSourcesAndDevices />
            <MostViewedPages />
            <RecentVisitorActivity />
        </div>
    );
}

export default Analytics;