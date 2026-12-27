import ProjectHeader from "./Projects/ProjectHeader";
import ProjectStatistics from "./Projects/ProjectStatistics";

function Projects() {
    return (
        <div className="w-full flex flex-col items-stretch justify-start p-2 gap-3">
            <ProjectHeader />
            <ProjectStatistics />
        </div>
    );
}
export default Projects;