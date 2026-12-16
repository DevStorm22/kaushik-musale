import CyberSecurity from "../../assets/Professional Profile/cyber-security.png"
import Networking from "../../assets/Professional Profile/network.png"
import FullStackDeveloper from "../../assets/Professional Profile/software-developer.png"
import SocialMediaManagement from "../../assets/Professional Profile/social-media-management.png"
function ProfessionalProfiles() {
    const profiles = [
        { icon: CyberSecurity, title: "Securing the Digital World", description: "Focused on identifying vulnerabilities, understanding security threats, and protecting digital systems through cybersecurity practices and security tools.", },
        { icon: Networking, title: "Connecting Systems & Networks", description: "Interested in network infrastructure, routing, switching, network configuration, and troubleshooting to build reliable and secure communication systems.", },
        { icon: FullStackDeveloper, title: "Building Digital Experiences", description: "Passionate about building responsive web applications by combining modern frontend technologies, backend development, REST APIs, and database management.", },
        { icon: SocialMediaManagement, title: "Connecting Through Digital Media", description: "Experienced in creating digital content, managing online communities, developing content strategies, and building meaningful digital engagement through DevStorm.", },
    ];
    return (
        <div className="flex flex-col bg-[#084ba5] w-full rounded-lg p-5 text-white gap-2">
            <h1 className="text-2xl font-bold">2. My Professional Profiles</h1>
            <p className="text-md md:text-xl">Four areas that define my professional interests and capabilities.</p>
            <div className="grid md:grid-cols-2 gap-2 w-full">
                {profiles.map((profile, index) => (
                    <div className="flex flex-col text-white gap-3 border-2 border-white p-3 rounded-lg items-center" key={index}>
                        <img src={profile.icon} className="size-15" />
                        <h2 className="text-3xl font-bold">
                            {profile.title}
                        </h2>
                        <p className="text-xl">
                            {profile.description}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ProfessionalProfiles;