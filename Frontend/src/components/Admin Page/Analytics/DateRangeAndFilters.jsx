import { useState } from "react";

function DateRangeAndFilters() {
    const [selectedDateRange, setSelectedDateRange] = useState("today");
    const dateRages = [
        { label: "Today", value: "today" },
        { label: "7 days", value: "7days" },
        { label: "30 days", value: "30days" },
        { label: "This year", value: "thisYear" },
    ]
    return (
        <div className="flex flex-col p-3 gap-3 bg-white text-[#084ba5] rounded-lg">
            <h1 className="text-3xl font-bold">Date Range & Filters</h1>
            <div className="flex gap-5">
                {dateRages.map((range) => (
                    <button
                        key={range.value}
                        className={`border-2 px-3 py-2 rounded-3xl cursor-pointer ${
                            selectedDateRange === range.value
                                ? "text-[#084ba5] bg-white"
                                : "text-white bg-[#084ba5] hover:bg-[#084ba5] hover:text-white"
                        }`}
                        onClick={() => setSelectedDateRange(range.value)}
                    >
                        {range.label}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default DateRangeAndFilters;