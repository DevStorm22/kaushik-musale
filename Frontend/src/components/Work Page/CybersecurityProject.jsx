import PasswordHealthCheckerAndStrongPasswordGenerator from "../../assets/Work/Cyber Security/Password Health Checker and Strong Password Generator.mp4";
function CybersecurityProject() {
    const projectVideos = [
        { title: "Password Health Checker and Strong Password Generator", videoLink: PasswordHealthCheckerAndStrongPasswordGenerator, description: "A tool that evaluates password strength and generates strong, secure passwords to improve account protection and password hygiene.", },
    ];
    return (
        <div className="bg-[#084ba5] flex flex-col gap-2 p-5 rounded-lg">
            <div className="grid md:grid-cols-3 gap-4">
                {projectVideos.map((projectVideo, index) => (
                    <div className="bg-white p-3 text-[#084ba5] gap-2 rounded-lg flex flex-col items-center">
                        <video className="w-64 md:w-112 h-36 md:h-63 rounded-lg" src={projectVideo.videoLink} controls autoPlay loop muted/>
                        <h1 className="text-2xl font-bold">{projectVideo.title}</h1>
                        <p className="text-xl">{projectVideo.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default CybersecurityProject;