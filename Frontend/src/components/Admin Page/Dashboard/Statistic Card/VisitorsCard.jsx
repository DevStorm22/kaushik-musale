import Visitors from "../../../../assets/Admin/traffic-white.png";
function VisitorsCard({totalVisitors}) {
    return (
        <div className="flex flex-col gap-2 text-white bg-[#084ba5] p-3 rounded-lg">
            <div className="flex justify-between">
                <div className="text-lg">Total Visitors</div>
                <div>
                    <img src={Visitors} className="size-8" alt="Visitors" />
                </div>
            </div>
            <div className="text-3xl font-bold">{totalVisitors}</div>
            <div className="text-xl">Total visitors who have accessed your portfolio website.</div>
        </div>
    );
}

export default VisitorsCard;