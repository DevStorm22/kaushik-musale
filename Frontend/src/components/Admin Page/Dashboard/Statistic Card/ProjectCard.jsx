import Projects from "../../../../assets/Admin/project.png";
function ProjectCard({totalProject}) {
    return (
        <div className="flex flex-col gap-2 text-white bg-[#084ba5] p-3 rounded-lg">
            <div className="flex justify-between">
                <div className="text-lg">Total Projects</div>
                <div>
                    <img src={Projects} className="size-8" alt="Visitors" />
                </div>
            </div>
            <div className="text-3xl font-bold">{totalProject}</div>
            <div className="text-xl">Total projects currently published on your portfolio.</div>
        </div>
    );
}

export default ProjectCard;