import { motion } from "motion/react";
import { Briefcase, Award } from "lucide-react";

const experiences = [
  {
    company: "Plinkmind(AR/VR/XR Development)",
    position: "Full Stack Developer Intern",
    duration: "Jul 2025 - Sep 2025",
    logo: "https://media.licdn.com/dms/image/v2/D4D0BAQEsnCQUCrZWDw/company-logo_200_200/company-logo_200_200/0/1712426542941?e=2147483647&v=beta&t=ctAgO5MtDftwTPQOILJjSnHJ0qnD_JTVG74Q9_M68B4",
    certificate: "https://drive.google.com/file/d/1v4kfd6aU1uLDahcwM_WTu9QFvM2oW0Yq/view?usp=drive_link",
    description: [
      "Developed responsive XR showcase and client-facing websites using HTML, CSS, JavaScript, Webflow, and Figma.",
      "Contributed to a full-stack client project using Node.js, Express.js, and REST APIs, reducing website load time by 30%.",
      "Collaborated with senior developers and cross-functional teams on MongoDB Atlas-backed client solutions, gathering requirements, implementing feedback, and enhancing the Plinkmind dashboard to deliver performant and user-centric web solutions."
    ],
    tech: ["HTML", "CSS", "JavaScript", "React.js", "Webflow", "Figma", "Node.js", "Express.js", "REST APIs", "MongoDB"],
  },
  {
    company: "IBM SkillsBuild",
    position: "AI Agent Intern",
    duration: "Jul 2025 - Aug 2025",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvRxXXtCxbqB3Fp6ssw8Swi7Jq1gIo7rpaZgIlT7xO_TgzANl8NBCE6_iq&s=10",
    certificate: "https://drive.google.com/file/d/1_07xjfQajlE7aOSu8WpAqTmfC3pKDUho/view?usp=drive_link",
    description: [
      "Engineered an AI-powered Resume Builder using HTML, CSS, JavaScript, React.js, and Gemini API.",
      "Implemented prompt engineering techniques and real-time LLM API integration to generate structured and personalized resume content, reducing manual drafting effort by 50%.",
      "Gained hands-on experience in Generative AI, Large Language Models, AI workflows, and API integration through project-based tasks, applying prompt engineering to optimize content generation pipelines and improve AI response quality in real-time applications."
    ],
    tech: ["HTML", "CSS", "JavaScript", "React.js", "Gemini API", "LLMs", "Prompt Engineering"],
  },
  {
    company: "IBM SkillsBuild",
    position: "Front End Web Developer Intern",
    duration: "Jun 2024 - Aug 2024",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvRxXXtCxbqB3Fp6ssw8Swi7Jq1gIo7rpaZgIlT7xO_TgzANl8NBCE6_iq&s=10",
    certificate: "https://drive.google.com/file/d/1pEixv-de4pHOrJlKGFFXbcV8HOGO0MX3/view?usp=drive_link",
    description: [
      "Developed and deployed a responsive e-commerce website as the final project using HTML, CSS, JavaScript, and React.js.",
      "Implemented modern UI components, intuitive navigation, and mobile-friendly layouts improving cross-device compatibility by 40%.",
      "Integrated RESTful APIs and applied frontend best practices for performance optimization, accessibility, and responsive web design, collaborating with development teams to implement new features and increasing overall workflow efficiency by 25%."
    ],
    tech: ["HTML", "CSS", "JavaScript", "React.js", "RESTful APIs", "Responsive Design"],
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Professional <span className="text-accent-blue">Experience</span></h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent-blue to-accent-purple mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.3 }}
              className="glass-card p-6 flex flex-col relative overflow-hidden group border-t-2 border-t-transparent hover:border-t-accent-blue transition-all duration-300"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-white/5 rounded-xl overflow-hidden flex items-center justify-center shrink-0 border border-white/10 group-hover:border-accent-purple group-hover:scale-110 transition-all duration-300">
                  <img src={exp.logo} alt={exp.company} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white leading-tight mb-1">{exp.position}</h3>
                  <p className="text-accent-purple font-medium text-sm">{exp.company}</p>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full text-xs font-medium text-text-gray mb-6 w-fit border border-white/5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-blue animate-pulse"></span>
                {exp.duration}
              </div>
              
              <ul className="text-text-gray/90 text-sm leading-relaxed mb-8 flex-grow list-disc list-outside ml-4 space-y-2">
                {exp.description.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
              
              <div className="flex flex-wrap gap-2 mt-auto mb-6">
                {exp.tech.map((t) => (
                  <span key={t} className="px-2.5 py-1 text-[11px] font-medium bg-white/5 border border-white/10 rounded-md text-white/70 hover:text-white hover:bg-white/10 transition-colors">
                    {t}
                  </span>
                ))}
              </div>
              
              {exp.certificate && (
                <a
                  href={exp.certificate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 bg-accent-blue/10 hover:bg-accent-blue/20 text-accent-blue rounded-lg text-sm font-medium transition-colors border border-accent-blue/20"
                >
                  <Award size={16} />
                  View Certificate
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
