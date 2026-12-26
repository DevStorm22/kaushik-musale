import RecentContact from "./Recent Activity/RecentContact";
import RecentTestimonial from "./Recent Activity/RecentTestimonial";

function RecentActivity() {
    return (
        <div className="flex flex-col gap-3 p-3 border-2 border-white rounded-lg">
            <h1 className="text-3xl font-bold">Recent Activities</h1>
            <div className="grid grid-cols-2 gap-3">
                <RecentContact />
                <RecentTestimonial />
            </div>
        </div>
    );
}

export default RecentActivity;