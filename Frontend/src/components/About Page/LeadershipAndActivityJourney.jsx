function LeadershipAndActivityJourney() {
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
    
    return (
        <div className="relative mx-auto max-w-5xl">
            {/* Central Timeline Line */}
            <div className="absolute bottom-6 left-5 top-6 w-0.5 bg-[#1E90FF]/30 md:left-1/2 md:-translate-x-1/2" />
            <div className="space-y-8 md:space-y-10">
                {leadershipAndActivityJourney.map((item, index) => (
                    <div key={item.number} className="relative grid grid-cols-[40px_minmax(0,1fr)] items-center gap-4 md:grid-cols-[minmax(0,1fr)_48px_minmax(0,1fr)] md:gap-6">
                        {/* Timeline Marker */}
                        <div className="relative z-10 col-start-1 flex items-center justify-center self-center md:col-start-2">
                            <div className="flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-white bg-[#084ba5] text-sm font-bold tracking-wide text-white shadow-[0_0_0_3px_rgba(30,144,255,0.20),0_4px_12px_rgba(6,19,38,0.15)] transition-all duration-300 hover:scale-110 hover:bg-[#1E90FF] md:h-12 md:w-12">
                                {String(item.number).padStart(2, "0")}
                            </div>
                        </div>
                        {/* Journey Card */}
                        <div className={`group relative col-start-2 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_4px_20px_rgba(6,19,38,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#1E90FF]/50 hover:shadow-[0_14px_35px_rgba(8,75,165,0.12)] md:p-7 ${index % 2 === 0 ? "md:col-start-1" : "md:col-start-3"}`}>
                            {/* Top Accent */}
                            <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#084ba5] to-[#1E90FF]" />
                            <div className="pt-1">
                                {/* Card Header */}
                                <div className="mb-6 flex items-center justify-between gap-3">
                                    <span className="text-[11px] font-bold uppercase tracking-[2px] text-[#1E90FF]">
                                        Leadership Milestone{" "}
                                        {String(item.number).padStart(2, "0")}
                                    </span>
                                    <span className="rounded-full bg-blue-50 px-3 py-1 text-[11px] font-semibold text-[#084ba5]">
                                        {item.number <= 3 ? "NSS" : item.number <= 7 ? "College Activities" : "Institutional Leadership"}
                                    </span>
                                </div>
                                {/* Title */}
                                <h3 className="text-xl font-bold leading-snug text-[#061326] transition-colors duration-300 group-hover:text-[#084ba5] md:text-2xl" >
                                    {item.title}
                                </h3>
                                {/* Subtitle */}
                                <p className="mt-2 text-sm font-semibold text-[#1E90FF]">
                                    {item.subtitle}
                                </p>
                                {/* Divider */}
                                <div className="my-5 h-px w-14 bg-[#1E90FF]/50 transition-all duration-300 group-hover:w-24" />
                                {/* Description */}
                                <p className="text-sm leading-7 text-slate-600 md:text-[15px]">
                                    {item.description}
                                </p>
                                {/* Footer */}
                                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                                    <span className="text-xs font-medium text-slate-500">
                                        Leadership & Community Engagement
                                    </span>
                                    <span className="text-sm font-bold text-[#084ba5]">
                                        {String(item.number).padStart(2, "0")}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default LeadershipAndActivityJourney;