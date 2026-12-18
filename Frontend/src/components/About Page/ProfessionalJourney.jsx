function ProfessionalJourney() {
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

    return (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {
                professionalJourney.map((item) =>
                    (
                        <div key={item.number} className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_4px_20px_rgba(6,19,38,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#1E90FF]/50 hover:shadow-[0_12px_30px_rgba(8,75,165,0.10)] md:p-8" >
                            {/* Top Accent */}
                            <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#084ba5] to-[#1E90FF]" />
                            {/* Card Header */}
                            <div className="mb-6 flex items-center justify-between">
                                <span className="text-xs font-bold uppercase tracking-[2px] text-[#1E90FF]" >
                                    Milestone {String(item.number).padStart(2, "0")}
                                </span>
                                {/* Number Badge */}
                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-lg font-bold text-[#084ba5] transition-all duration-300 group-hover:bg-[#084ba5] group-hover:text-white" >
                                    {String(item.number).padStart(2, "0")}
                                </div>
                            </div>
                            <h3 className="mb-3 text-xl font-bold leading-snug text-[#061326] transition-colors {/* Card Content */} group-hover:text-[#084ba5] md:text-2xl" >
                                {item.title}
                            </h3>
                            <p className="mb-5 text-sm font-semibold text-[#1E90FF]">
                                {item.subtitle}
                            </p>
                            <div className="mb-5 h-px w-14 bg-[#1E90FF]/50 transition-all duration-300 group-hover:w-24" />
                            <p className="text-sm leading-7 text-slate-600 md:text-[15px]">
                                {item.description}
                            </p>
                            {/* Bottom Decoration */}
                            <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-4" >
                                <span className="text-xs font-medium text-slate-400">
                                    Professional Development
                                </span>
                                <span className="text-sm font-bold text-[#1E90FF]">
                                    {String(item.number).padStart(2, "0")}
                                </span>
                            </div>
                        </div>
                    )
                )
            }
        </div>
    );
}

export default ProfessionalJourney;