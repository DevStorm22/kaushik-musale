import Projects from "../../../../assets/Admin/projects.png";
function ProjectCard() {
    return (
        <div className="flex flex-col gap-2 bg-white text-[#084ba5] p-3 rounded-lg">
            <div className="flex justify-between">
                <div className="text-lg">Total Projects</div>
                <div>
                    <img src={Projects} className="size-8" alt="Visitors" />
                </div>
            </div>
            <div className="text-3xl font-bold">10+</div>
            <div className="text-xl">Total projects currently published on your portfolio.</div>
        </div>
    );
}

export default ProjectCard;