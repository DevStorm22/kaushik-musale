import { useEffect, useState } from "react";
import SampleChart from "../../../../assets/Admin/sample chart.webp"
import { getAnalytics } from "../../../../services/analyticsService";
function ChartSection() {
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
        <div className="flex flex-col bg-[#084ba5] text-white w-[60%] p-3 gap-3 rounded-lg">
            <h1 className="text-3xl font-bold">Website Traffic</h1>
            <h2 className="text-xl">Visitors activity - 7 days</h2>
            {loading ? (
                <p>Loading...</p>
            ) : error ? (
                <p>Error: {error.message}</p>
            ) : (
                <img src={SampleChart} alt="Sample Chart" className="w-160 h-90" />
            )}
        </div>
    );
}

export default ChartSection;