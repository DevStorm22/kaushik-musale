import CybersecurityProject from "../components/Work Page/CybersecurityProject";
import FullStackDevelopmentProject from "../components/Work Page/FullStackDevelopmentProject";
import SocialMediaProject from "../components/Work Page/SocialMediaProject";
import NetworkingProject from './../components/Work Page/NetworkingProject';

function Work() {
    const options = [
        {optionText: "All", optionOnClick: ""},
        {optionText: "Full-Stack Development", optionOnClick: <FullStackDevelopmentProject />, },
        {optionText: "Computer Networking", optionOnClick: <NetworkingProject />, },
        {optionText: "Cybersecurity", optionOnClick: <CybersecurityProject />, },
        {optionText: "Social Media", optionOnClick: <SocialMediaProject />, },
    ];
    return (
        <div className="flex flex-col gap-3">
            <div className="flex gap-2 bg-[#084ba5] rounded-lg p-3">
                {options.map((option, index) => (
                    <div className="text-2xl p-2 text-white hover:bg-white hover:text-[#084ba5] rounded-lg cursor-pointer">
                        {option}
                    </div>
                ))}
            </div>
            <div className="flex flex-col gap-3">
                <div>All Projects</div>
                <FullStackDevelopmentProject />
                <NetworkingProject />
                <CybersecurityProject />
                <SocialMediaProject />
            </div>
        </div>
    );
}

export default Work;