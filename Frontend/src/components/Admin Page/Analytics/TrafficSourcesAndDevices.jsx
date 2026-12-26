import TrafficSources from './Traffic Sources And Devices/TrafficSources';
import Devices from './Traffic Sources And Devices/Devices';
function TrafficSourcesAndDevices() {
    return (
        <div className="flex flex-col p-3 gap-3 bg-white text-[#084ba5] rounded-lg">
            <h1 className="text-3xl font-bold">Traffic Sources & Devices</h1>
            <div className="grid grid-cols-2 bg-[#084ba5] rounded-lg gap-3 p-3">
                <TrafficSources />
                <Devices />
            </div>
        </div>
    );
}

export default TrafficSourcesAndDevices;