import { useEffect, useState } from "react";
import Visitors from "../../../../assets/Admin/traffic-white.png";
import { getAnalytics } from "../../../../services/analyticsService";
function VisitorsCard() {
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
        <div className="flex flex-col gap-2 text-white bg-[#084ba5] p-3 rounded-lg">
            <div className="flex justify-between">
                <div className="text-lg">Total Visitors</div>
                <div>
                    <img src={Visitors} className="size-8" alt="Visitors" />
                </div>
            </div>
            <div className="text-3xl font-bold">{loading ? "Loading..." : error ? error.message : analytics?.totalVisitors ?? 0}</div>
            <div className="text-xl">Total visitors who have accessed your portfolio website.</div>
        </div>
    );
}

export default VisitorsCard;