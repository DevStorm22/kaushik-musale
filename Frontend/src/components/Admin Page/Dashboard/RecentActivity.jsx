import RecentContact from "./Recent Activity/RecentContact";
import RecentTestimonial from "./Recent Activity/RecentTestimonial";

function RecentActivity() {
    return (
        <div className="flex flex-col p-3 justify-between gap-3 bg-white text-[#084ba5] rounded-lg">
            <h1 className="text-3xl font-bold">Recent Activities</h1>
            <div className="grid grid-cols-2 gap-3">
                <RecentContact />
                <RecentTestimonial />
            </div>
        </div>
    );
}

export default RecentActivity;