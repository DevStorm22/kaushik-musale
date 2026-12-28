import ProjectFilters from "./Projects/ProjectFilters";
import ProjectHeader from "./Projects/ProjectHeader";
import ProjectListing from "./Projects/ProjectListing";
import ProjectStatistics from "./Projects/ProjectStatistics";

function Projects() {
    return (
        <div className="w-full flex flex-col items-stretch justify-start p-2 gap-3">
            <ProjectHeader />
            <ProjectStatistics />
            <ProjectFilters />
            <ProjectListing />
        </div>
    );
}
export default Projects;