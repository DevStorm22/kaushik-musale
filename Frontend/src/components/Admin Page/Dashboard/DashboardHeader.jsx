import { useEffect, useState } from "react";

function DashboardHeader() {
    const [currentDateTime, setCurrentDateTime] = useState(new Date());
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentDateTime(new Date());
        }, 1000);
        return () => clearInterval(interval);
    }, []);
    const formattedTime = currentDateTime.toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
    });
    const formattedDate = currentDateTime.toLocaleDateString("en-IN", {
        timeZone: "Asia/Kolkata",
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric"
    });
    return (
        <div className="w-full flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
            <div className="flex flex-col gap-2 flex-1 min-w-0">
                <h1 className="text-lg font-bold text-white sm:text-2xl lg:text-4xl">
                    Dashboard Overview
                </h1>
                <h2 className="text-sm sm:text-base lg:text-xl">
                    Welcome back! Here's what's happening with your portfolio.
                </h2>
            </div>
            <div className="flex flex-col gap-1 text-left sm:text-right shrink-0">
                <h1 className="font-semibold text-base sm:text-lg lg:text-xl">
                    {formattedDate}
                </h1>
                <p className="text-lg sm:text-xl lg:text-2xl tabular-nums">
                    {formattedTime}
                </p>
            </div>
        </div>
    );
}

export default DashboardHeader;