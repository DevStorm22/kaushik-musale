import RecentContact from "./Recent Activity/RecentContact";

function RecentActivity() {
    return (
        <div className="grid grid-cols-2 gap-3 p-3">
            <RecentContact />
            <div>Right</div>
        </div>
    );
}

export default RecentActivity;