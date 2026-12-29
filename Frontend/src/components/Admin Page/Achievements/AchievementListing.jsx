import BMS from "../../../assets/Certificate/Bajaj Manufacturing Systems.jpg"
import ErrorBite from "../../../assets/Certificate/ErrorBite Intership Completion.jpg"
import IRJET from "../../../assets/Certificate/IRJET- Kaushik Musale.jpg"
import CEH from "../../../assets/Certificate/CEH Training.jpg"
import Edit from "../../../assets/Admin/edit.png";
import Delete from "../../../assets/Admin/bin.png";

function AchievementListing() {
    const Achievements = [
        { title: "Bajaj Manufacturing Systems", status: "in progress", image: BMS, category: "Awards" },
        { title: "Error Bite Internship", status: "completed", image: ErrorBite, category: "Competitions" },
        { title: "IRJET Research Paper", status: "drafted", image: IRJET, category: "Certifications" },
        { title: "CEH Training", status: "published", image: CEH, category: "Leadership" },
    ];
    return (
        <div className="flex flex-col gap-3 p-3 bg-white text-[#084ba5] rounded-lg">
            <h1 className="text-3xl font-bold">Achievement Listing</h1>
            <div className="grid grid-cols-2 rounded-lg gap-3">
                {
                    Achievements.map((Achievement, index) => (
                        <div key={index} className="flex flex-col bg-[#084ba5] text-white p-3 gap-3 rounded-lg">
                            <img src={Achievement.image} alt={Achievement.title} className="size-[100%] border-white border-2 rounded-lg p-3" />
                            <h1 className="text-2xl font-bold">{Achievement.title}</h1>
                            <p className="text-xl">{Achievement.category}</p>
                            <div className={`px-2 py-1 w-fit rounded-3xl text-sm ${Achievement.status === "in progress" ? "text-[#0000FF] bg-[#90D5FF]" : Achievement.status === "completed" ? "text-[#1C4629] bg-[#A1F7A7]" : Achievement.status === "drafted" ? "text-[#8B0000] bg-[#FF7F7F]" : Achievement.status === "published" ? "text-[#FFCC00] bg-[#FFFFC5]" : "text-[#000000] bg-[#FFFFFF]"}`}>
                                {Achievement.status.toUpperCase()}
                            </div>
                            <div className="flex gap-3 p-3 justify-end">
                                <img src={Edit} alt="Edit" className="size-5 cursor-pointer" />
                                <img src={Delete} alt="Delete" className="size-5 cursor-pointer" />
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    );
}

export default AchievementListing;