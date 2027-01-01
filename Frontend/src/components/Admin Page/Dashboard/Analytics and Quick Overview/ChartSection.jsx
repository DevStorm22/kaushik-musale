import { useEffect, useState } from "react";
import { getAnalytics, getTrafficAnalytics } from "../../../../services/analyticsService";
import TrafficLineChart from "../../Analytics/TrafficLineChart";
function ChartSection() {
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [trafficData, setTrafficData] = useState([]);
    
    useEffect(() => {
        const gettingAnalytics = async () => {
            try {
                const response = await getAnalytics();
                setAnalytics(response.data);
                console.log(analytics);
                setLoading(false);
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false);
            }
        };
        gettingAnalytics();
    }, []);

    useEffect(() => {
            const gettingTrafficAnalytics = async () => {
                try {
                    const trafficAnalytics = await getTrafficAnalytics(7);
                    setTrafficData(trafficAnalytics.data.traffic);
                    console.log(trafficData);
                    setLoading(false);
                } catch (error) {
                    setError(error);
                } finally {
                    setLoading(false);
                }
            };
            gettingTrafficAnalytics();
    }, []);
    
    return (
        <div className="flex flex-col bg-[#084ba5] text-white w-[60%] p-3 gap-3 rounded-lg">
            <h1 className="text-3xl font-bold">Website Traffic</h1>
            <h2 className="text-xl">Visitors activity - 7 days</h2>
            {
                loading ? (
                    <p>Loading...</p>
                ) : error ? (
                    <p>Error: {error.message}</p>
                ) : (
                    <div className="flex flex-col gap-3 bg-white p-3 rounded-lg">
                        <TrafficLineChart trafficData={trafficData} dateRange="7" />
                    </div>
                )
            }
        </div>
    );
}

export default ChartSection;