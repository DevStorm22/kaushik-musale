import AchievementsAndRecognition from "../components/About Page/AchievementsAndRecognition";
import Introduction from "../components/About Page/Introduction";
import ProfessionalProfiles from "../components/About Page/ProfessionalProfiles";

function About() {
    return (
        <div className="flex flex-col gap-3">
            <Introduction />
            <ProfessionalProfiles />
            <AchievementsAndRecognition />
        </div>
    );
}

export default About;