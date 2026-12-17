import Devstorm from "../../assets/Devstorm/cropped_circle_image.png"
import Awarness from "../../assets/Beyond Technology/CyberSecurityAwarnessProgram.jpeg"
import Content from "../../assets/Beyond Technology/Content.png"
import Leadership from "../../assets/Beyond Technology/Leadership.jpg"

function BeyondTechnology() {
    const contributions = [
        { image: Devstorm, title: "DevStorm – Personal Initiative", description: "Building a technology-focused identity through cybersecurity content, educational posts, and digital awareness.", },
        { image: Awarness, title: "Community & Awareness", description: "Promoting cybersecurity awareness and helping people understand digital safety through educational initiatives.", },
        { image: Leadership, title: "Leadership & Collaboration", description: "Enjoying teamwork, organizing activities, coordinating initiatives, and creating opportunities for others.", },
        { image: Content, title: "Content & Knowledge Sharing", description: "Turning technical concepts and experiences into accessible content that helps others learn and grow.", },
    ];
    return (
        <div className="flex flex-col bg-[#084ba5] w-full rounded-lg p-5 text-white gap-2">
            <h1 className="text-2xl font-bold">
                5. Beyond Technology
            </h1>
            <p className="text-lg">Beyond Technology, Into Possibilities</p>
            <div className="grid md:grid-cols-1 gap-2 w-full">
                {contributions.map((contribution, index) => (
                    <div className="flex text-white gap-3 border-2 border-white p-3 rounded-lg items-center" key={index}>
                        <img src={contribution.image} className="size-20 rounded-lg" />
                        <div className="flex flex-col gap-3">
                            <h2 className="text-3xl font-bold">
                                {contribution.title}
                            </h2>
                            <p className="text-xl">
                                {contribution.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default BeyondTechnology;