import KaushikMusaleWebsite from "../../assets/Work/Full Stack Development/Kaushik Musale Website Video.mp4";

function FullStackDevelopmentProject() {
    const projectVideos = [
        { title: "Kaushik Musale Website", videoLink: KaushikMusaleWebsite, description: "A walkthrough showcasing my personal portfolio website, highlighting its design, responsive layout, professional journey, projects, and technical skills." },
    ];
    return (
        <div className="bg-[#084ba5] flex flex-col gap-2 p-5 rounded-lg">
            <div className="grid md:grid-cols-3 gap-4">
                {projectVideos.map((projectVideo, index) => (
                    <div className="bg-white p-3 text-[#084ba5] gap-2 rounded-lg flex flex-col items-center">
                        <video className="w-64 md:w-112 h-36 md:h-63 bg-black rounded-lg" src={projectVideo.videoLink} controls autoPlay loop muted/>
                        <h1 className="text-2xl font-bold">{projectVideo.title}</h1>
                        <p className="text-xl">{projectVideo.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default FullStackDevelopmentProject;