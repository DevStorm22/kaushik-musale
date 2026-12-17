function AchievementsAndRecognition() {
    const achievements = [
        { title: "10+", description: "Technical Competitons", },
        { title: "25+", description: "Technical Courses and Learning", },
        { title: "2025", description: "Awarded by the then Governor of Maharashtra", },
        { title: "Leadership", description: "Institutional Committees and Clubs like ISR, NSS, Cyber Warriors, Sports, Tech, Placement" }
    ];
    
    return (
        <div className="flex flex-col bg-[#084ba5] w-full rounded-lg p-5 text-white gap-2">
            <h1 className="text-2xl font-bold">
                4. Achievements & Recognition
            </h1>
            <div className="grid md:grid-cols-2 gap-2 w-full">
            {achievements.map((achievement, index) => (
                    <div className="flex flex-col text-white gap-3 border-2 border-white p-3 rounded-lg items-center" key={index}>
                        <h2 className="text-3xl font-bold">
                            {achievement.title}
                        </h2>
                        <p className="text-xl">
                            {achievement.description}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default AchievementsAndRecognition;