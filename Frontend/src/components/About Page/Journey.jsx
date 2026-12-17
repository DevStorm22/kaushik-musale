function Journey() {
    const jouneyTypes = [
        "Academic Journey",
        "Professional Journey",
        "Cyber security & Networking Journey",
        "Leadership & Activity Journey",
        "Digital Media & DevStorm Journey",
        "Personal Growth & Exploration Journey",
    ];
    const academicJourneys = [
        {
            number: 1,
            title: "SSC",
            specializationOrBoard: "Maharashtra State Board",
            institution: "Patwardhan High School, Ratnagiri",
            description: "Completed my secondary education, building a strong academic foundation while developing essential learning skills, discipline, and curiosity that shaped my educational journey.",
            status: "Completed",
            completionYear: 2020,
        },
        {
            number: 2,
            title: "HSC",
            specializationOrBoard: "Science Stream",
            institution: "Abhyankar Kulkarni Junior College, Ratnagiri",
            description: "Completed my Higher Secondary Education in the Science stream, strengthening my foundation in scientific concepts, analytical thinking, and problem-solving while preparing for undergraduate studies in Information Technology.",
            status: "Completed",
            completionYear: 2022,
        },
        {
            number: 3,
            title: "Graduation",
            specializationOrBoard: "Bachelor of Science Information Technology",
            institution: "Gogate Jogalekar College, Ratnagiri",
            description: "Earned my Bachelor of Science in Information Technology (B.Sc. IT), developing foundational knowledge in programming, databases, computer systems, networking, and software development.",
            status: "Completed",
            completionYear: 2025,
        },
        {
            number: 4,
            title: "Postgraduation",
            specializationOrBoard: "Master of Computer Application Cyber Security",
            institution: "D. Y. Patil University – School of Humanities & Sciences, Navi Mumbai",
            description: "Currently pursuing a Master of Computer Applications (MCA) with a specialization in Cyber Security, expanding my understanding of information security, ethical hacking, network security, and vulnerability assessment.",
            status: "Pursuing",
            completionYear: 2027,
        },
    ];
    const professionalJourney = [
        {
            number: 1,
            title: "Programming & Development Foundations",
            subtitle: "Exploring the World of Development",
            description: "Started building my technical foundation through programming languages, web technologies, databases, and software development concepts. Gradually developed an interest in creating functional and user-friendly digital solutions.",
        },
        {
            number: 2,
            title: "Full Stack Development",
            subtitle: "Exploring the MERN Stack",
            description: "Expanded my development skills by working with MongoDB, Express.js, React.js, and Node.js. Explored frontend development, backend fundamentals, REST APIs, and database integration.",
        },
        {
            number: 3,
            title: "Professional Internship",
            subtitle: "Associate Development Engineer - Team Facilitator",
            description: "Gained six months of professional experience through a MERN Stack Developer internship. Contributed to website development, explored REST API integration, collaborated using GitHub, and gained exposure to real-world development workflows.",
        },
        {
            number: 4,
            title: "Independent Development",
            subtitle: "Building My Personal Portfolio",
            description: "Started developing my personal portfolio using React.js and Tailwind CSS, bringing together my projects, technical skills, achievements, and professional identity in one digital platform.",
        },
    ];

    const cyberAndNetworkingJourney = [
        {
            number: 1,
            title: "Computer Networking Fundamentals",
            subtitle: "Understanding Network Infrastructure",
            description: "Developed foundational knowledge of computer networking, including OSI and TCP/IP models, IPv4 and IPv6 addressing, subnetting, routing, switching, VLANs, and network troubleshooting.",
        },
        {
            number: 2,
            title: "Practical Networking & Configuration",
            subtitle: "Exploring Cisco Networking",
            description: "Practised network design, device configuration, routing, and switching using Cisco Packet Tracer. Explored network communication, connectivity testing, and troubleshooting techniques.",
        },
        {
            number: 3,
            title: "Entering Cybersecurity",
            subtitle: "Exploring Information Security",
            description: "Expanded my knowledge of cybersecurity concepts, ethical hacking, network security, security protocols, vulnerability assessment, and common digital threats.",
        },
        {
            number: 4,
            title: "Security Tools & Hands-on Practice",
            subtitle: "Learning Through Practical Exploration",
            description: "Gained practical exposure to tools such as Wireshark, Nmap, Nessus, and OpenVAS/Greenbone for network traffic analysis, reconnaissance, and vulnerability assessment in lab environments.",
        },
        {
            number: 5,
            title: "Professional Technical Training",
            subtitle: "CEH & CCNA Training",
            description: "Pursued Certified Ethical Hacker (CEH) and Cisco Certified Network Associate (CCNA) training to strengthen my technical understanding of ethical hacking, network infrastructure, and security practices.",
        },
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
            <div className="grid md:grid-cols-2 gap-2">
                <div className="flex flex-col text-white gap-3 border-2 border-white p-3 rounded-lg items-center">
                    <h2 className="text-3xl font-bold">
                        {jouneyTypes.at(0)}
                    </h2>
                </div>
                <div className="flex flex-col text-white gap-3 border-2 border-white p-3 rounded-lg items-center">
                    <h2 className="text-3xl font-bold">
                        {jouneyTypes.at(1)}
                    </h2>
                </div>
                <div className="flex flex-col text-white gap-3 border-2 border-white p-3 rounded-lg items-center">
                    <h2 className="text-3xl font-bold">
                        {jouneyTypes.at(2)}
                    </h2>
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