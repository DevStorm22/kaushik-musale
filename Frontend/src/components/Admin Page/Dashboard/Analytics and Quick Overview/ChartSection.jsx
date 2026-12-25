import SampleChart from "../../../../assets/Admin/sample chart.webp"
function ChartSection() {
    return (
        <div className="flex flex-col bg-white text-[#084ba5] w-[60%] p-3 gap-3 rounded-lg">
            <h1 className="text-3xl font-bold">Website Traffic</h1>
            <h2 className="text-xl">Visitors activity - 7 days</h2>
            <img src={SampleChart} alt="Sample Chart" className="w-160 h-90" />
        </div>
    );
}

export default ChartSection;