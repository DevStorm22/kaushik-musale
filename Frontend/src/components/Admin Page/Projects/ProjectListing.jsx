import FullStackProjectSample from "../../../assets/WorkGallery/Development WorkGallery/Development WorkGallery Sample.png";
import CyberSecurityProjectSample from "../../../assets/WorkGallery/Cyber WorkGallery/Cyber WorkGallery Sample.png";
import NetworkingProjectSample from "../../../assets/WorkGallery/Networking WorkGallery/Networking WorkGallery Sample.png";
import SocialMediaProjectSample from "../../../assets/WorkGallery/Social WorkGallery/Social WorkGallery Sample.png";
import Edit from "../../../assets/Admin/edit.png";
import Delete from "../../../assets/Admin/bin.png";

function ProjectListing() {
    const projects = [
        { title: "Kaushik Musale Portfolio Project", status: "in progress", image: FullStackProjectSample, category: "Full Stack" },
        { title: "Password Health Checker Project", status: "completed", image: CyberSecurityProjectSample, category: "Cyber Security" },
        { title: "VIC Model Networking Project", status: "drafted", image: NetworkingProjectSample, category: "Networking" },
        { title: "DYPUSHS Social Media Project", status: "published", image: SocialMediaProjectSample, category: "Social Media" },
    ];
    return (
        <div className="flex flex-col gap-3 p-3 bg-white text-[#084ba5] rounded-lg">
            <h1 className="text-3xl font-bold">Project Listing</h1>
            <div className="grid grid-cols-2 rounded-lg gap-3">
                {
                    projects.map((project, index) => (
                        <div key={index} className="flex flex-col bg-[#084ba5] text-white p-3 gap-3 rounded-lg">
                            <img src={project.image} alt={project.title} className="size-[100%] border-white border-2 rounded-lg p-3" />
                            <h1 className="text-2xl font-bold">{project.title}</h1>
                            <p className="text-xl">{project.category}</p>
                            <div className={`px-2 py-1 w-fit rounded-3xl text-sm ${project.status === "in progress" ? "text-[#0000FF] bg-[#90D5FF]" : project.status === "completed" ? "text-[#1C4629] bg-[#A1F7A7]" : project.status === "drafted" ? "text-[#8B0000] bg-[#FF7F7F]" : project.status === "published" ? "text-[#FFCC00] bg-[#FFFFC5]" : "text-[#000000] bg-[#FFFFFF]"}`}>
                                {project.status.toUpperCase()}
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

export default ProjectListing;