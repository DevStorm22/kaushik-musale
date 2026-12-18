function DigitalMediaAndDevstormJourney() {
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
            description: "Gained practical experience working with institutional social media platforms across Instagram and LinkedIn. Placement Cell: Managed Instagram and LinkedIn, including content shooting, editing, scheduling, and publishing. ISR Committee: Contributed to Instagram content through shooting and editing. College Instagram: Contributed to content production through shooting and editing. College LinkedIn: Contributed to content production through shooting and editing.",
        },
        {
            number: 6,
            title: "Growing the DevStorm Community",
            subtitle: "Digital Branding & Community Engagement",
            description: "Developed experience in social media branding, content planning, audience engagement, visual communication, and community building through DevStorm.",
        },
    ];

    return (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {digitalMediaAndDevstormJourney.map((item) => (
            <div key={item.number} className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#1E90FF]/50 hover:shadow-xl">
              {/* Top Accent */}
              <div className="h-1.5 w-full bg-gradient-to-r from-[#084ba5] to-[#1E90FF]" />
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                {/* Number and Label */}
                <div className="mb-6 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#084ba5]">
                    Journey Milestone
                  </span>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#084ba5] text-sm font-bold tracking-wider text-white shadow-md transition-all duration-300 group-hover:bg-[#1E90FF]">
                    {String(item.number).padStart(2, "0")}
                  </div>
                </div>
                {/* Title */}
                <h3 className="mb-2 text-xl font-bold leading-snug text-[#061326]">
                  {item.title}
                </h3>
                {/* Subtitle */}
                <p className="mb-5 text-sm font-semibold text-[#1E90FF]">
                  {item.subtitle}
                </p>
                {/* Divider */}
                <div className="mb-5 h-px w-full bg-slate-200" />
                {/* Description */}
                <p className="text-sm leading-7 text-slate-600">
                  {item.description}
                </p>
                {/* Responsibilities - Milestone 5 */}
                {item.responsibilities && (
                  <div className="mt-5 space-y-4">
                    {item.responsibilities.map((responsibility, index) => (
                      <div key={index} className="flex gap-3">
                        <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#1E90FF]" />
                        <div>
                          <h4 className="text-sm font-semibold text-[#061326]">
                            {responsibility.platform}
                          </h4>
                          <p className="mt-1 text-xs leading-6 text-slate-600">
                            {responsibility.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {/* Footer */}
                <div className="mt-auto pt-7">
                  <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="text-xs font-medium text-slate-400">
                      DevStorm & Digital Media
                    </span>
                    <span className="text-sm font-semibold text-[#084ba5] transition-transform duration-300 group-hover:translate-x-1">
                      {String(item.number).padStart(2, "0")}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
    );
}

export default DigitalMediaAndDevstormJourney;