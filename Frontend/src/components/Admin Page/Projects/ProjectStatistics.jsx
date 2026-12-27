import DraftedProject from "./Project Statistics/DraftedProject";
import ProjectCategories from "./Project Statistics/ProjectCategories";
import PublishedProject from "./Project Statistics/PublishedProject";
import Totalproject from "./Project Statistics/TotalProject";

function ProjectStatistics() {
    return (
        <div className="flex flex-col bg-white gap-3 p-3 rounded-lg text-[#084ba5]">
            <h1 className="text-3xl font-bold">Project Statics</h1>
            <div className="grid grid-cols-2 gap-3">
                <Totalproject />
                <PublishedProject />
                <DraftedProject />
                <ProjectCategories />
            </div>
        </div>
    );
}

export default ProjectStatistics;