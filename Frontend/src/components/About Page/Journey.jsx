import AcademicJourney from "./AcademicJouney.jsx";
import CyberSecurityAndNetworkingJourney from "./CyberSecurityAndNetworkingJourney.jsx";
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

    const leadershipAndActivityJourney = [
        {
            number: 1,
            title: "NSS Involvement",
            subtitle: "National Service Scheme (NSS)",
            description: "Actively participated in NSS activities, contributing to community service, volunteering programmes, and social awareness initiatives. Took on senior management responsibilities during two NSS camps, supporting activity planning and coordination.",
        },
        {
            number: 2,
            title: "NSS Leadership Recognition",
            subtitle: "Best Leader",
            description: "Recognized as NSS Best Leader for leadership, active participation, and contributions to student activities and community engagement.",
        },
        {
            number: 3,
            title: "NSS Avhan Disaster Management Camp",
            subtitle: "State-Level Disaster Management Camp",
            description: "Participated in the NSS Avhan State-Level Disaster Management Camp, gaining exposure to disaster preparedness, emergency response awareness, teamwork, and coordinated community service.",
        },
        {
            number: 4,
            title: "Cyber Warriors Club, GJC",
            subtitle: "Activity Director",
            description: "Served as Activity Director of the Quick Heal Foundation's Cyber Shiksha for Cyber Suraksha Cyber Warriors Club at Gogate Jogalekar College, contributing to activity planning, coordination, student engagement, and cybersecurity awareness initiatives.",
        },
        {
            number: 5,
            title: "Sports Committee",
            subtitle: "Head of Department – Sports Committee",
            description: "Took on leadership responsibilities within the college Sports Committee, contributing to team coordination, event organization, activity management, and student participation.",
        },
        {
            number: 6,
            title: "Tech Committee",
            subtitle: "Committee Member",
            description: "Participated in technical committee activities, supporting technology-related initiatives, coordination, and collaborative efforts within the institution.",
        },
        {
            number: 7,
            title: "Placement Cell",
            subtitle: "Student Coordinator – Placement Cell",
            description: "Contributed to placement-related activities through student coordination, communication, and engagement, supporting placement initiatives and interactions between students and the placement team.",
        },
        {
            number: 8,
            title: "Cyber Warriors Club, DYPUSHS",
            subtitle: "Club President",
            description: "Led student initiatives under the Quick Heal Foundation's Cyber Shiksha for Cyber Suraksha programme. Coordinated club activities, encouraged student participation, and contributed to cybersecurity awareness initiatives.",
        },
        {
            number: 9,
            title: "Institutional Social Responsibility (ISR) Committee",
            subtitle: "Coordinator – ISR Committee",
            description: "Contributed to institutional social responsibility initiatives through coordination, student engagement, and participation in community-oriented activities and social outreach programmes.",
        },
    ];

    const digitalMediaAndDevstormJourney = [
        {
            number: 1,
            title: "The Beginning of DevStorm",
            subtitle: "Building a Technology-Focused Identity",
            description: "Started DevStorm as a personal initiative combining my interests in cybersecurity, technology, digital creativity, and knowledge sharing.",
        },
        {
            number: 2,
            title: "Cybersecurity Awareness Initiatives",
            subtitle: "Promoting Digital Safety",
            description: "Participated in cybersecurity awareness initiatives and created educational content to help people understand online threats, account security, cyber hygiene, and safer digital practices.",
        },
        {
            number: 3,
            title: "DNS Reconnaissance Mastery",
            subtitle: "28-Post LinkedIn Educational Series",
            description: "Transformed a detailed 69-page DNS Reconnaissance report into a structured 28-post LinkedIn educational series, making technical concepts accessible to the cybersecurity community.",
        },
        {
            number: 4,
            title: "Email Footprinting Mastery",
            subtitle: "20-Post Educational Series",
            description: "Developed a planned 20-post educational series focused on email footprinting, presenting technical concepts and techniques through structured content.",
        },
        {
            number: 5,
            title: "Institutional Social Media & Content Production",
            subtitle: "Social Media Management and Content Creation",
            description: "Gained practical experience working with institutional social media platforms across Instagram and LinkedIn. <br />- Placement Cell: Managed Instagram and LinkedIn, including content shooting, editing, scheduling, and publishing.<br />- ISR Committee: Contributed to Instagram content through shooting and editing.<br />- College Instagram: Contributed to content production through shooting and editing.<br />- College LinkedIn: Contributed to content production through shooting and editing.",
        },
        {
            number: 6,
            title: "Growing the DevStorm Community",
            subtitle: "Digital Branding & Community Engagement",
            description: "Developed experience in social media branding, content planning, audience engagement, visual communication, and community building through DevStorm.",
        },
    ];

    const personalGrowthAndEExplorationJourney = [
        {
            number: 1,
            title: "Continuous Learning",
            subtitle: "A Mindset of Lifelong Learning",
            description: "Developed a habit of continuously exploring new concepts, technologies, and ideas beyond formal education. I believe that learning is an ongoing process driven by curiosity, consistency, and practical exploration.",
        },
        {
            number: 2,
            title: "Exploring New Technologies",
            subtitle: "Stepping Beyond My Comfort Zone",
            description: "Explored different areas of technology, experimented with unfamiliar tools, and developed an interest in understanding how different technologies work together to solve real-world problems.",
        },
        {
            number: 3,
            title: "Problem-Solving & Experimentation",
            subtitle: "Learning Through Practical Experiences",
            description: "Enjoy breaking down complex problems, experimenting with different approaches, and learning from both successes and failures. These experiences have helped me develop analytical thinking and adaptability.",
        },
        {
            number: 4,
            title: "Communication & Knowledge Sharing",
            subtitle: "Learning Together, Growing Together",
            description: "Developed communication and knowledge-sharing skills through interactions, collaborative activities, awareness initiatives, and explaining technical concepts to different audiences.",
        },
        {
            number: 5,
            title: "Creativity & New Perspectives",
            subtitle: "Thinking Beyond Conventional Approaches",
            description: "Explored creative ways to present ideas, communicate information, and approach challenges. This has helped me combine technical thinking with creativity and practical execution.",
        },
        {
            number: 6,
            title: "Adaptability & Personal Development",
            subtitle: "Growing Through New Experiences",
            description: "Embraced different responsibilities, environments, and challenges that encouraged me to become more adaptable, responsible, self-aware, and confident in approaching new opportunities.",
        },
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
                </div>
                <div className="flex flex-col text-white gap-3 border-2 border-white p-3 rounded-lg items-center">
                    <h2 className="text-3xl font-bold">
                        {jouneyTypes.at(4)}
                    </h2>
                </div>
                <div className="flex flex-col text-white gap-3 border-2 border-white p-3 rounded-lg items-center">
                    <h2 className="text-3xl font-bold">
                        {jouneyTypes.at(5)}
                    </h2>
                </div>
            </div>
        </div>
    );
}

export default Journey;