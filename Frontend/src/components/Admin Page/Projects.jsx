import ProjectHeader from "./Projects/ProjectHeader";
import Totalproject from "./Projects/TotalProject";

function Projects() {
    return (
        <div className="w-full flex flex-col items-stretch justify-start p-2 gap-3">
            <ProjectHeader />
            <Totalproject />
        </div>
    );
}
export default Projects;