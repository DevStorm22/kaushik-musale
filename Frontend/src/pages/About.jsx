import AchievementsAndRecognition from "../components/About Page/AchievementsAndRecognition";
import BeyondTechnology from "../components/About Page/BeyondTechnnology";
import Introduction from "../components/About Page/Introduction";
import Journey from "../components/About Page/Journey";
import ProfessionalProfiles from "../components/About Page/ProfessionalProfiles";

function About() {
    return (
        <div className="flex flex-col gap-3">
            <Introduction />
            <ProfessionalProfiles />
            <Journey />
            <AchievementsAndRecognition />
            <BeyondTechnology />
        </div>
    );
}

export default About;