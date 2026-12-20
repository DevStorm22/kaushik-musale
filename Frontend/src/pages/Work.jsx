import CybersecurityProject from "../components/Work Page/CybersecurityProject";
import FullStackDevelopmentProject from "../components/Work Page/FullStackDevelopmentProject";
import NetworkingProject from './../components/Work Page/NetworkingProject';

function Work() {
    return (
        <div>
            <div>
                <div>All</div>
                <div>Full-Stack Development</div>
                <div>Computer Networking</div>
                <div>Cybersecurity</div>
                <div>Social Media</div>
            </div>
            <div>
                Body
                <div>All Projects</div>
                <FullStackDevelopmentProject />
                <NetworkingProject />
                <CybersecurityProject />
                <div>Social Media Management Projects</div>
            </div>
        </div>
    );
}

export default Work;