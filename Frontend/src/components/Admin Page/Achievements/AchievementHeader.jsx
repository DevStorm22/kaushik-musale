function AchievementHeader() {
    return (
        <div className="flex p-3 justify-between gap-3 bg-white text-[#084ba5] rounded-lg">
            <div className="flex flex-col gap-2 justify-center">
                <h1 className="text-3xl font-bold">Manage Achievements</h1>
                <p className="text-xl">Manage your awards, certifications and recognitions.</p>
            </div>
            <div className="flex items-center">
                <button className="flex items-center px-3 py-1 rounded-2xl bg-[#084ba5] text-white gap-2 text-xl h-fit">
                    <p className="font-bold">+</p>
                    <p>Add Achievement</p>
                </button>
            </div>
        </div>
    );
}

export default AchievementHeader;