function DateRangeAndFilters() {
    return (
        <div className="flex flex-col p-3 gap-3 bg-white text-[#084ba5] rounded-lg">
            <h1 className="text-3xl font-bold">Date Range & Filters</h1>
            <div className="flex gap-5">
                <button className="bg-[#084ba5] text-white border-2 px-3 py-2 rounded-3xl hover:bg-white hover:text-[#084ba5] cursor-pointer">Today</button>
                <button className="bg-[#084ba5] text-white border-2 px-3 py-2 rounded-3xl hover:bg-white hover:text-[#084ba5] cursor-pointer">7 days</button>
                <button className="bg-[#084ba5] text-white border-2 px-3 py-2 rounded-3xl hover:bg-white hover:text-[#084ba5] cursor-pointer">30 days</button>
                <button className="bg-[#084ba5] text-white border-2 px-3 py-2 rounded-3xl hover:bg-white hover:text-[#084ba5] cursor-pointer">This year</button>
            </div>
        </div>
    );
}

export default DateRangeAndFilters;