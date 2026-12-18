function CyberSecurityAndNetworkingJourney() {
    const cyberAndNetworkingJourney = [
        {
            number: 1,
            title: "Computer Networking Fundamentals",
            subtitle: "Understanding Network Infrastructure",
            description: "Developed foundational knowledge of computer networking, including OSI and TCP/IP models, IPv4 and IPv6 addressing, subnetting, routing, switching, VLANs, and network troubleshooting.",
            tags: ["OSI Model", "TCP/IP", "IPv4 / IPv6", "Subnetting"],
        },
        {
            number: 2,
            title: "Practical Networking & Configuration",
            subtitle: "Exploring Cisco Networking",
            description: "Practised network design, device configuration, routing, and switching using Cisco Packet Tracer. Explored network communication, connectivity testing, and troubleshooting techniques.",
            tags: ["Cisco Packet Tracer", "Routing", "Switching", "VLAN"],
        },
        {
            number: 3,
            title: "Entering Cybersecurity",
            subtitle: "Exploring Information Security",
            description: "Expanded my knowledge of cybersecurity concepts, ethical hacking, network security, security protocols, vulnerability assessment, and common digital threats.",
            tags: ["Ethical Hacking", "Network Security", "VAPT"],
        },
        {
            number: 4,
            title: "Security Tools & Hands-on Practice",
            subtitle: "Learning Through Practical Exploration",
            description: "Gained practical exposure to tools such as Wireshark, Nmap, Nessus, and OpenVAS/Greenbone for network traffic analysis, reconnaissance, and vulnerability assessment in lab environments.",
            tags: ["Wireshark", "Nmap", "Nessus", "OpenVAS"],
        },
        {
            number: 5,
            title: "Professional Technical Training",
            subtitle: "CEH & CCNA Training",
            description: "Pursued Certified Ethical Hacker (CEH) and Cisco Certified Network Associate (CCNA) training to strengthen my technical understanding of ethical hacking, network infrastructure, and security practices.",
            tags: ["CEH Training", "CCNA Training"],
        },
    ];

    return (
        <div className="relative">
            {/* Connecting Line */}
            <div className="absolute bottom-8 left-5 top-8 w-[3px] bg-gradient-to-b from-[#084ba5] via-[#1E90FF] to-[#084ba5] md:left-6" />
            <div className="space-y-8 md:space-y-10">
                {cyberAndNetworkingJourney.map((item) =>
                    (
                        <div key={item.number} className="relative grid grid-cols-[40px_minmax(0,1fr)] items-start gap-4 md:grid-cols-[48px_minmax(0,1fr)] md:gap-7" >
                            {/* Timeline Node */}
                            <div className="relative z-10 flex justify-center pt-6">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full border-4 border-white bg-[#084ba5] text-xs font-bold text-white shadow-md transition-all duration-300 hover:scale-110 hover:bg-[#1E90FF] md:h-12 md:w-12" >
                                    {String(item.number).padStart(2, "0")}
                                </div>
                            </div>
                            {/* Milestone Card */}
                            <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_4px_20px_rgba(6,19,38,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#1E90FF]/50 hover:shadow-[0_12px_30px_rgba(8,75,165,0.10)] md:p-7" >
                                {/* Accent */}
                                <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-[#084ba5] to-[#1E90FF]" />
                                <span className="text-xs font-bold uppercase tracking-[2px] text-[#1E90FF]">
                                    Milestone {String(item.number).padStart(2, "0")}
                                </span>
                                <h3 className="mt-3 text-xl font-bold leading-snug text-[#061326] transition-colors group-hover:text-[#084ba5] md:text-2xl">
                                    {item.title}
                                </h3>
                                <p className="mt-2 text-sm font-semibold text-[#1E90FF]">
                                    {item.subtitle}
                                </p>
                                <div className="my-5 h-px w-14 bg-[#1E90FF]/50 transition-all duration-300 group-hover:w-24" />
                                <p className="text-sm leading-7 text-slate-600 md:text-[15px]">
                                    {item.description}
                                </p>
                                {/* Technical Tags */}
                                <div className="mt-6 flex flex-wrap gap-2">
                                    {item.tags.map((tag) =>
                                        (
                                            <span key={tag} className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-medium     text-[#084ba5]" >
                                                {tag}
                                            </span>
                                        )
                                    )}
                                </div>
                            </div>
                        </div>
                    )
                )}
            </div>
        </div>
    );
}

export default CyberSecurityAndNetworkingJourney;