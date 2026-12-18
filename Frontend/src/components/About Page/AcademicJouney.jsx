function AcademicJourney() {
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
    return (
        <div className="relative mx-auto max-w-5xl">
            {/* Central Timeline Line */}
            <div className="absolute bottom-6 left-5 top-6 w-0.5 bg-[#1E90FF]/30 md:left-1/2 md:-translate-x-1/2" />
            <div className="space-y-10 md:space-y-14">
                {academicJourneys.map((item, index) =>
                    (
                        <div key={item.number} className="relative grid grid-cols-[40px_minmax(0,1fr)] items-center gap-4 md:grid-cols-[minmax(0,1fr)_48px_minmax(0,1fr)] md:gap-6" >
                            {/* Timeline Marker */}
                            <div className="relative z-10 col-start-1 flex items-center justify-center md:col-start-2">
                                <div className="group/node relative flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-white bg-[#084ba5] shadow-[0_0_0_3px_rgba(30,144,255,0.25),0_4px_12px_rgba(6,19,38,0.15)] transition-all duration-300 hover:scale-110 hover:bg-[#1E90FF] md:h-12 md:w-12">
                                    <span className="text-sm font-bold tracking-wide text-white">
                                        {String(item.number).padStart(2, "0")}
                                    </span>
                                </div>
                            </div>
                            {/* Journey Card */}
                            <div className={`group relative col-start-2 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_4px_20px_rgba(6,19,38,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#1E90FF]/50 hover:shadow-[0_14px_35px_rgba(8,75,165,0.12)] ${index % 2 === 0 ? "md:col-start-1" : "md:col-start-3"}`} >
                                {/* Top Accent */}
                                <div className="h-1 w-full bg-gradient-to-r from-[#084ba5] to-[#1E90FF]" />
                                <div className="p-6 md:p-7">
                                    {/* Header */}
                                    <div className="mb-6 flex items-center justify-between gap-3">
                                        <span className="text-[11px] font-bold uppercase tracking-[2px] text-[#1E90FF]">
                                            Academic Milestone {String(item.number).padStart(2, "0")}
                                        </span>
                                        <span className={`rounded-full px-3 py-1 text-[11px] font-semibold ${ item.status === "Pursuing" ? "bg-blue-50 text-[#084ba5]" : "bg-slate-100 text-slate-600" }`}>
                                            {item.status}
                                        </span>
                                    </div>
                                    {/* Title and Academic Details */}
                                    <div className="flex items-start gap-4">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#084ba5] transition-colors group-hover:bg-[#084ba5] group-hover:text-white">
                                            <span className="text-sm font-bold">
                                                {String(item.number).padStart(2, "0")}
                                            </span>
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <h3 className="text-xl font-bold leading-snug text-[#061326] transition-colors group-hover:text-[#084ba5] md:text-2xl">
                                                {item.title}
                                            </h3>
                                            <p className="mt-2 text-sm font-semibold text-[#1E90FF]">
                                                {item.specializationOrBoard}
                                            </p>
                                        </div>
                                    </div>
                                    {/* Description */}
                                    <div className="my-5 h-px w-14 bg-[#1E90FF]/50 transition-all duration-300 group-hover:w-24" />
                                    <p className="text-sm leading-7 text-slate-600 md:text-[15px]">
                                        {item.description}
                                    </p>
                                    {/* Footer */}
                                    <div className="mt-6 flex flex-wrap items-end justify-between gap-3 border-t border-slate-100 pt-5">
                                        <div className="flex min-w-0 flex-1 items-start gap-2">
                                            <span className="mt-0.5 text-[#1E90FF]">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M22 10v6M2 10l10-5 10 5-10 5-10-5Z"/>
                                                    <path d="M6 12v5c3.3 2.7 8.7 2.7 12 0v-5"/>
                                                </svg>
                                            </span>
                                            <span className="text-xs font-medium leading-5 text-slate-500">
                                                {item.institution}
                                            </span>
                                        </div>
                                        <span className="shrink-0 text-lg font-bold text-[#084ba5]">
                                            {item.completionYear}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )
                )}
            </div>
        </div>
    );
}

export default AcademicJourney;