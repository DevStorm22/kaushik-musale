import SampleChart from "../../../assets/Admin/sample chart.webp";
function WebsiteTrafficOverview({ analytics, loading, error }) {
    return (
        <div className="flex flex-col p-3 gap-3 bg-white text-[#084ba5] rounded-lg">
            <h1 className="text-3xl font-bold">Website Traffic Overview</h1>
            <div className="flex justify-between">
                <h1 className="text-lg">Visitor Trends</h1>
                <div className="flex px-2 py-1 text-white bg-[#084ba5] rounded-2xl">Line Chart</div>
            </div>
            <div className="flex flex-col gap-3">
                <h1 className="text-4xl font-bold">{loading ? "Loading..." : error ? error.message : analytics?.totalVisitors ?? 0}</h1>
                <p className="text-xl">Visitor activity over the selected period</p>
                <img src={SampleChart} alt="Sample Chart" className="w-320 h-180" />
            </div>
        </div>
    );
}

export default WebsiteTrafficOverview;