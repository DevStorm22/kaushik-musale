import Introduction from "../components/About Page/Introduction";
import ProfessionalProfiles from "../components/About Page/ProfessionalProfiles";

function About() {
    return (
        <div className="flex flex-col gap-3">
            <Introduction />
            <ProfessionalProfiles />
        </div>
    );
}

export default About;