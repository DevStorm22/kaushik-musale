import AcademicJourney from "./AcademicJouney.jsx";
import CyberSecurityAndNetworkingJourney from "./CyberSecurityAndNetworkingJourney.jsx";
import DigitalMediaAndDevstormJourney from "./DigitalMediaAndDevstormJourney.jsx";
import LeadershipAndActivityJourney from "./LeadershipAndActivityJourney.jsx";
import PersonalGrowthAndExplorationJourney from "./PersonalGrowthAndExplorationJourney.jsx";
import ProfessionalJourney from "./ProfessionalJourney.jsx";
function Journey() {
    const journeyTypes = [
        { type: "Academic Journey", component: <AcademicJourney />},
        { type: "Professional Journey", component: <ProfessionalJourney />},
        { type: "Cyber security & Networking Journey", component: <CyberSecurityAndNetworkingJourney />},
        { type: "Leadership & Activity Journey", component: <LeadershipAndActivityJourney />},
        { type: "Digital Media & DevStorm Journey", component: <DigitalMediaAndDevstormJourney />},
        { type: "Personal Growth & Exploration Journey", component: <PersonalGrowthAndExplorationJourney />},
    ];

    return (
        <div className="flex flex-col bg-[#084ba5] w-full rounded-lg p-5 text-white gap-2">
            <h1 className="text-2xl font-bold">
                3. My Journeys
            </h1>
            <div className="grid gap-2">
                {
                    journeyTypes.map((journeyType, index) => (
                        <div className="flex flex-col text-white gap-3 border-2 border-white p-3 rounded-lg items-center">
                            <h2 className="text-3xl font-bold">
                                {journeyType.type}
                            </h2>
                            {journeyType.component}
                        </div>
                    ))
                }
            </div>
        </div>
    );
}

export default Journey;