import ErrorBiteIntershipCompletion from "../assets/Certificate/ErrorBite Intership Completion.jpg";
import ResearchPaperPublition from "../assets/Certificate/IRJET- Kaushik Musale.jpg";
import CCNATraining from "../assets/Certificate/CCNA Training.jpg";
import InformationSecurityAndEthicalHackingTraining from "../assets/Certificate/CEH Training.jpg";
import EthicalHacking from "../assets/Certificate/Ethical Hacking - NPTEL.jpg";
import LinuxUnhatched from "../assets/Certificate/NDG Linux Unhatc-certificate_page-0001.jpg";
import GetConnected from "../assets/Certificate/Cisco Get Connected.jpg";
import IntroductionToCyberSecurity from "../assets/Certificate/Introduction to Cyber security.jpg";
import NetworkSecurity from "../assets/Certificate/Network security.png";
import BasicsOfPython from "../assets/Certificate/Basics of Python.jpg";
import PythonForBeginners from "../assets/Certificate/Python for Begginers - Learn Python from Scratch.jpg";
import PowerBIForDataAnalysis from "../assets/Certificate/Power BI for Data Analysis.jpg";
import SQLDeveloper from "../assets/Certificate/SQL Developer.jpg";
import IntroductionToJAVA from "../assets/Certificate/Introduction to JAVA.png";
import PHPIntroduction from "../assets/Certificate/PHP Introduction.jpeg";
import BajajManufacturingSystems from "../assets/Certificate/Bajaj Manufacturing Systems.jpg";

function Achievements() {
    const certificates = [
        { title: "Associate Development Engineer - Team Facilitator", authority: "ErrorBite", source: ErrorBiteIntershipCompletion, },
        { title: "Research Paper Publition", authority: "Internation Research Journal of Engineering and Technology", source: ResearchPaperPublition, },
        { title: "CCNA Training", authority: "Sysap Technologies", source: CCNATraining, },
        { title: "Information Security & Ethical Hacking Training", authority: "Sysap Technologies", source: InformationSecurityAndEthicalHackingTraining, },
        { title: "Ethical Hacking", authority: "National Programme on Technology Enhanced Learning", source: EthicalHacking, },
        { title: "Linux Unhatched", authority: "Network Development Group", source: LinuxUnhatched, },
        { title: "Get Connected", authority: "Cisco", source: GetConnected, },
        { title: "Introduction to Cyber Security", authority: "Vodaphone Idea Foundation", source: IntroductionToCyberSecurity, },
        { title: "Network Security", authority: "SkillSoft", source: NetworkSecurity, },
        { title: "Basics of Python", authority: "Infosys Springboard", source: BasicsOfPython, },
        { title: "Python for Beginners", authority: "Infosys Springboard", source: PythonForBeginners, },
        { title: "Power BI for Data Analysis", authority: "Vodaphone Idea Foundation", source: PowerBIForDataAnalysis, },
        { title: "SQL Developer", authority: "Infosys Springboard", source: SQLDeveloper, },
        { title: "Introduction to JAVA", authority: "SkillSoft", source: IntroductionToJAVA, },
        { title: "PHP Introduction", authority: "LearnTube - Career Ninja", source: PHPIntroduction, },
        { title: "Bajaj Manufacturing Systems - Certification Program", authority: "Bajaj Manufacturing Systems", source: BajajManufacturingSystems, },
    ];
    return (
        <div className="flex flex-col bg-[#084ba5] w-full rounded-lg p-5 items-center text-white gap-5">
            <h1 className="text-3xl font-bold">Achievements and Certifications</h1>
            <div className="grid md:grid-cols-3 gap-4">
                {certificates.map((certificate, index) => (
                    <div className="bg-white p-3 text-[#084ba5] gap-2 rounded-lg flex flex-col items-center">
                        <img className="w-64 md:w-112 h-36 md:h-63 bg-black rounded-lg" src={certificate.source} controls autoPlay loop muted/>
                        <h1 className="text-2xl font-bold">{certificate.title}</h1>
                        <p className="text-xl">{certificate.authority}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Achievements;