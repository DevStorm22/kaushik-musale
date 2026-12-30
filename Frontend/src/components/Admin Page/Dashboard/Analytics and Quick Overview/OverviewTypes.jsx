import Project from "../../../../assets/Admin/project.png"
import Achievement from "../../../../assets/Admin/badge.png"
import Testimonial from "../../../../assets/Admin/email.png"
import Contact from "../../../../assets/Admin/speech-bubble-white.png"

function OverviewTypes() {
    const overviews = [
        {title: "Project Management", icon: Project, },
        {title: "Achievements", icon: Achievement, },
        {title: "Testimonials", icon: Testimonial, },
        {title: "Contact Inbox", icon: Contact, },
    ];
    return (
        <div className="flex flex-col p-3 gap-10 w-[40%] bg-[#084ba5] text-white rounded-lg">
            <h1 className="text-3xl font-bold">Quick Overview</h1>
            <div className="flex flex-col gap-3">
            {
                overviews.map((overview, index) => (
                    <div key={index} className="flex items-center gap-5 p-2 cursor-pointer border-2 border-white rounded-lg">
                        <img src={overview.icon} className="size-7" />
                        <p className="text-2xl font-bold">{overview.title}</p>
                    </div>
                ))
            }
            </div>
        </div>
    );
}

export default OverviewTypes;