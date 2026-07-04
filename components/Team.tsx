const team = [
  {
    initials: "TA",
    name: "Tunde Adebayo",
    role: "CEO",
    bio: "Cybersecurity consultant with 10 years enterprise security experience across West Africa.",
    linkedin: "#",
  },
  {
    initials: "SO",
    name: "Samuel Osei",
    role: "CTO",
    bio: "ML engineer, ex-Andela, specializes in biometric AI and real-time inference pipelines.",
    linkedin: "#",
  },
  {
    initials: "BE",
    name: "Blessing Eze",
    role: "CPO",
    bio: "Product manager, ex-Interswitch, fintech specialist with deep HR-tech product experience.",
    linkedin: "#",
  },
];

export default function Team() {
  return (
    <section id="team" className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="mb-16 max-w-3xl text-center mx-auto">
        <p className="crypto-label mb-4">Team</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white leading-tight">
          Get to know amazing people
        </h2>
        <p className="text-lg text-gray-400 leading-relaxed">
          Our mission is to be the African standard for workforce security —
          empowering enterprises to eliminate fraud with intelligent
          verification. Our team includes software developers, AI engineers,
          product designers, and domain experts.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {team.map((member) => (
          <div key={member.name} className="crypto-card p-6 text-center">
            <div className="w-[72px] h-[72px] rounded-full bg-[#c6ff00] flex items-center justify-center mx-auto mb-4">
              <span className="text-lg font-black text-black">{member.initials}</span>
            </div>
            <div className="text-base font-semibold text-white">{member.name}</div>
            <div className="text-xs text-[#c6ff00] mb-3">{member.role}</div>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">{member.bio}</p>
            <a
              href={member.linkedin}
              className="text-xs text-gray-500 hover:text-white transition-colors"
            >
              LinkedIn &rarr;
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
