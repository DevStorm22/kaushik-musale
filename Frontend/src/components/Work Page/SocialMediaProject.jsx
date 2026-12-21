import BajajEvent from "../../assets/Work/Social Media Management/Bajaj Event.mp4";
import FireSafetyDrill from "../../assets/Work/Social Media Management/Fire safety drill.mp4";
import FYNTUNESolutionsCampusInterview from "../../assets/Work/Social Media Management/FYNTUNE Solutions Campus Interview.mp4";
import InductionProgramBAMA from "../../assets/Work/Social Media Management/Induction Program BA.mp4";
import InductionProgramBCAMCA from "../../assets/Work/Social Media Management/Induction Program BCA MCA new.mp4";
import POSHAndPOCSOReel from "../../assets/Work/Social Media Management/POSH and POCSO Reel.mp4";
import PRVideo from "../../assets/Work/Social Media Management/PR video.mp4";
import SaintGobain from "../../assets/Work/Social Media Management/Saint-Gobain.mp4";
import StudentCouncilBadgePinningCeremonyReel from "../../assets/Work/Social Media Management/Student Council Badge Pinning Ceremony Reel.mp4";
function SocialMediaProject() {
    const projectVideos = [
        { title: "Bajaj Auto Event Reel", videoLink: BajajEvent, description: "Edited an event highlight video covering the BMS Certification Program in collaboration with Tata STRIVE, supported by Bajaj Auto Ltd., showcasing student participation and industry-oriented skill development.", },
        { title: "Fire Safety Reel", videoLink: FireSafetyDrill, description: "Edited an event highlight video capturing the Fire Drill & Awareness Program, showcasing fire safety demonstrations, emergency preparedness, evacuation procedures, and student participation.", },
        { title: "FynTune Solutions Pvt. Ltd. Campus Placement Drive Reel", videoLink: FYNTUNESolutionsCampusInterview, description: "Edited an event highlight video capturing the FYN TUNE SOLUTIONS PVT. LTD. interview process, showcasing student participation, industry interactions, and career opportunities.", },
        { title: "Introduction Program BA MA Reel", videoLink: InductionProgramBAMA, description: "Edited an event highlight video capturing the five-day MA & BA student orientation programme, showcasing welcoming activities, interactive sessions, student engagement, and the beginning of their academic journey.", },
        { title: "Introduction Program BCA MCA Reel", videoLink: InductionProgramBCAMCA, description: "Edited an event highlight video capturing the five-day MA & BA student orientation programme, showcasing welcoming activities, interactive sessions, student engagement, and the beginning of their academic journey.", },
        { title: "POSH & POCSO Reel", videoLink: POSHAndPOCSOReel, description: "Edited an event highlight video covering the Sexual Harassment & Legal Awareness Seminar, showcasing key discussions on POSH and POCSO, legal awareness, student participation, and promoting safe environments.", },
        { title: "PR Video", videoLink: PRVideo, description: "Edited a promotional (PR) video for the college, highlighting its campus, activities, facilities, and institutional identity through engaging visual storytelling.", },
        { title: "Placement Committee Reel", videoLink: SaintGobain, description: "Edited an event highlight video showcasing the Saint-Gobain Women's Recruitment Drive, highlighting industry exposure, recruitment activities, and opportunities for aspiring women professionals.", },
        { title: "Student Council Badge Pinning Ceremony Reel", videoLink: StudentCouncilBadgePinningCeremonyReel, description: "Edited an event highlight video capturing the Student Council Badge Ceremony, showcasing the recognition of student leaders, badge presentations, and moments celebrating leadership and responsibility.", },
    ];
    return (
        <div className="bg-[#084ba5] flex flex-col gap-2 p-5 rounded-lg">
            <div className="grid md:grid-cols-3 gap-4">
                {projectVideos.map((projectVideo, index) => (
                    <div className="bg-white p-3 text-[#084ba5] gap-2 rounded-lg flex flex-col items-center">
                        <video className="w-64 md:w-112 h-36 md:h-63 bg-black rounded-lg" src={projectVideo.videoLink} controls autoPlay loop muted />
                        <h1 className="text-2xl font-bold">{projectVideo.title}</h1>
                        <p className="text-xl">{projectVideo.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default SocialMediaProject;