import AvgSessionDuration from "./Key Performance Indicators/AvgSessionDuration";
import PageView from "./Key Performance Indicators/PageView";
import TotalVisitors from "./Key Performance Indicators/TotalVisitors";
import UniqueVisitor from "./Key Performance Indicators/UniqueVisitor";

function KeyPerformanceIndicators() {
    return (
        <div className="flex flex-col p-3 gap-3 bg-white text-[#084ba5] rounded-lg">
            <h1 className="text-3xl font-bold">Key Performance Indicators</h1>
            <div className="bg-[#084ba5] grid grid-cols-2 gap-2 p-2 rounded-lg">
                <TotalVisitors />
                <PageView />
                <UniqueVisitor />
                <AvgSessionDuration />
            </div>
        </div>
    );
}

export default KeyPerformanceIndicators;