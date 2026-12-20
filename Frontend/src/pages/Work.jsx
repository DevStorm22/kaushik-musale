import CybersecurityProject from "../components/Work Page/CybersecurityProject";
import FullStackDevelopmentProject from "../components/Work Page/FullStackDevelopmentProject";
import SocialMediaProject from "../components/Work Page/SocialMediaProject";
import NetworkingProject from './../components/Work Page/NetworkingProject';

function Work() {
    return (
        <div className="flex flex-col gap-3">
            <div>
                <div>All</div>
                <div>Full-Stack Development</div>
                <div>Computer Networking</div>
                <div>Cybersecurity</div>
                <div>Social Media</div>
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