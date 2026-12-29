function AchievementPagination() {
    return (
        <div className="flex bg-white justify-end    p-3 rounded-lg">
            <div className="flex gap-3">
                <div className="bg-[#084ba5] text-white rounded-3xl px-3 py-1">Previous</div>
                <div className="bg-[#084ba5] text-white rounded-3xl px-3 py-1">1</div>
                <div className="bg-[#084ba5] text-white rounded-3xl px-3 py-1">2</div>
                <div className="bg-[#084ba5] text-white rounded-3xl px-3 py-1">Next</div>
            </div>
        </div>
    );
}

export default AchievementPagination;