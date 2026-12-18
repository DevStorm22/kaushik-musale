import AcademicJourney from "./AcademicJouney.jsx";
import CyberSecurityAndNetworkingJourney from "./CyberSecurityAndNetworkingJourney.jsx";
import DigitalMediaAndDevstormJourney from "./DigitalMediaAndDevstormJourney.jsx";
import LeadershipAndActivityJourney from "./LeadershipAndActivityJourney.jsx";
import PersonalGrowthAndExplorationJourney from "./PersonalGrowthAndExplorationJourney.jsx";
import ProfessionalJourney from "./ProfessionalJourney.jsx";
function Journey() {
    const jouneyTypes = [
        "Academic Journey",
        "Professional Journey",
        "Cyber security & Networking Journey",
        "Leadership & Activity Journey",
        "Digital Media & DevStorm Journey",
        "Personal Growth & Exploration Journey",
    ];

    return (
        <div className="flex flex-col bg-[#084ba5] w-full rounded-lg p-5 text-white gap-2">
            <h1 className="text-2xl font-bold">
                3. My Journeys
            </h1>
            <div className="grid gap-2">
                <div className="flex flex-col text-white gap-3 border-2 border-white p-3 rounded-lg items-center">
                    <h2 className="text-3xl font-bold">
                        {jouneyTypes.at(0)}
                    </h2>
                    <AcademicJourney />
                </div>
                <div className="flex flex-col text-white gap-3 border-2 border-white p-3 rounded-lg items-center">
                    <h2 className="text-3xl font-bold">
                        {jouneyTypes.at(1)}
                    </h2>
                    <ProfessionalJourney />
                </div>
                <div className="flex flex-col text-white gap-3 border-2 border-white p-3 rounded-lg items-center">
                    <h2 className="text-3xl font-bold">
                        {jouneyTypes.at(2)}
                    </h2>
                    <CyberSecurityAndNetworkingJourney />
                </div>
                <div className="flex flex-col text-white gap-3 border-2 border-white p-3 rounded-lg items-center">
                    <h2 className="text-3xl font-bold">
                        {jouneyTypes.at(3)}
                    </h2>
                    <LeadershipAndActivityJourney />
                </div>
                <div className="flex flex-col text-white gap-3 border-2 border-white p-3 rounded-lg items-center">
                    <h2 className="text-3xl font-bold">
                        {jouneyTypes.at(4)}
                    </h2>
                    <DigitalMediaAndDevstormJourney />
                </div>
                <div className="flex flex-col text-white gap-3 border-2 border-white p-3 rounded-lg items-center">
                    <h2 className="text-3xl font-bold">
                        {jouneyTypes.at(5)}
                    </h2>
                    <PersonalGrowthAndExplorationJourney />
                </div>
            </div>
        </div>
    );
}

export default Journey;