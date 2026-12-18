function PersonalGrowthAndExplorationJourney() {
    const personalGrowthAndExplorationJourney = [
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
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute bottom-6 left-5 top-6 w-0.5 bg-[#1E90FF]/30 sm:left-6" />
          <div className="space-y-8 sm:space-y-10">
            {personalGrowthAndExplorationJourney.map((item) => (
              <div key={item.number} className="relative grid grid-cols-[40px_minmax(0,1fr)] items-center gap-4 sm:grid-cols-[48px_minmax(0,1fr)] sm:gap-6">
                {/* Timeline Node */}
                <div className="relative z-10 flex items-center justify-center self-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-white bg-[#084ba5] text-xs font-bold tracking-wide text-white shadow-[0_0_0_3px_rgba(30,144,255,0.20),0_4px_12px_rgba(6,19,38,0.15)] transition-all duration-300 hover:scale-110 hover:bg-[#1E90FF] sm:h-12 sm:w-12 sm:text-sm">
                    {String(item.number).padStart(2, "0")}
                  </div>
                </div>
                {/* Milestone Card */}
                <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#1E90FF]/50 hover:shadow-xl">
                  {/* Top Accent */}
                  <div className="h-1.5 w-full bg-gradient-to-r from-[#084ba5] to-[#1E90FF]" />
                  <div className="p-5 sm:p-7">
                    {/* Card Label */}
                    <div className="mb-5 flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold uppercase tracking-widest text-[#084ba5]">
                        Growth Milestone
                      </span>
                      <span className="rounded-full bg-[#1E90FF]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#084ba5]">
                        Ongoing
                      </span>
                    </div>
                    {/* Title */}
                    <h3 className="mb-2 text-lg font-bold leading-snug text-[#061326] transition-colors duration-300 group-hover:text-[#084ba5] sm:text-xl">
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
                    {/* Footer */}
                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                      <span className="text-xs font-medium text-slate-400">
                        Personal Development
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
        </div>
    );
}

export default PersonalGrowthAndExplorationJourney;