function NotificationPreference() {
    return (
        <div className="flex flex-col p-3 justify-between gap-3 bg-white text-[#084ba5] rounded-lg">
            <h1 className="text-3xl font-bold">04. Notification Preferences</h1>
            <div className="flex flex-col gap-3 p-3">
                <div className="flex justify-between">
                    <h2 className="text-xl">New Contact Message</h2>
                    <div className="flex px-2 py-1 text-[#1C4629] bg-[#A1F7A7] cursor-pointer rounded-3xl">
                        <p className="text-md">Enable</p>
                    </div>
                </div>
                <div className="flex justify-between">
                    <h2 className="text-xl">New Testimonial</h2>
                    <div className="flex px-2 py-1 text-[#1C4629] bg-[#A1F7A7] cursor-pointer rounded-3xl">
                        <p className="text-md">Enable</p>
                    </div>
                </div>
                <div className="flex justify-between">
                    <h2 className="text-xl">Pending Testimonial Alerts</h2>
                    <div className="flex px-2 py-1 text-[#1C4629] bg-[#A1F7A7] cursor-pointer rounded-3xl">
                        <p className="text-md">Enable</p>
                    </div>
                </div>
                <div className="flex justify-between">
                    <h2 className="text-xl">Website Activity Alert</h2>
                    <div className="flex px-2 py-1 text-[#898989] cursor-pointer rounded-3xl">
                        <p className="text-md">Disable</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default NotificationPreference;