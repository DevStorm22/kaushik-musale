import { useEffect, useState } from "react";
import { getAnalytics, getTrafficAnalytics } from "../../../services/analyticsService";
import TrafficLineChart from "./TrafficLineChart";
function WebsiteTrafficOverview({ dateRange }) {
    const [analytics, setAnalytics] = useState(null);
    const [trafficData, setTrafficData] = useState([]);
    const [analyticsLoading, setAnalyticsLoading] = useState(true);
    const [trafficLoading, setTrafficLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const gettingAnalytics = async () => {
            try {
                const response = await getAnalytics();
                setAnalytics(response.data);
                console.log("General Analytics:", response.data);
            } catch (error) {
                setError(error);
            } finally {
                setAnalyticsLoading(false);
            }
        };
        gettingAnalytics();
    }, []);

    useEffect(() => {
        let isActive = true;
        const gettingTrafficAnalytics = async () => {
            try {
                setTrafficLoading(true);
                setError(null);
                const response = await getTrafficAnalytics(dateRange);
                if (isActive) {
                    setTrafficData(response.data.traffic);
                    console.log("Traffic Analytics:", response.data.traffic);
                }
            } catch (error) {
                if (isActive) {
                    setError(error);
                }
            } finally {
                if (isActive) {
                    setTrafficLoading(false);
                }
            }
        };
        gettingTrafficAnalytics();
        return () => {
            isActive = false;
        };
    }, [dateRange]);

    return (
        <div className="flex flex-col p-3 gap-3 bg-white text-[#084ba5] rounded-lg">
            <h1 className="text-3xl font-bold">
                Website Traffic Overview
            </h1>
            <div className="flex justify-between">
                <h2 className="text-lg">
                    Visitor Trends
                </h2>
                <div className="flex px-2 py-1 text-white bg-[#084ba5] rounded-2xl">
                    Line Chart
                </div>
            </div>
            <div className="flex flex-col gap-3">
                <h1 className="text-4xl font-bold">
                    {analyticsLoading ? "Loading..." : analytics?.todaysVisitors ?? 0}
                </h1>
                <p className="text-xl">
                    Visitor activity over the selected period
                </p>
            </div>
            <div>
                {
                    trafficLoading ? (
                        <p>Loading traffic data...</p>
                    ) : error ? (
                        <p>Error: {error.message}</p>
                    ) : (
                        <TrafficLineChart trafficData={trafficData} dateRange={dateRange} />
                    )
                }
            </div>
        </div>
    );
}

export default WebsiteTrafficOverview;