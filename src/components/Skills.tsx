import { motion } from "motion/react";
import { Layout, Server, Database, Code, Wrench, Cloud } from "lucide-react";
import { cn } from "@/lib/utils";
import { 
  SiJavascript, SiTypescript, SiReact, SiTailwindcss, SiAxios,
  SiNodedotjs, SiExpress, SiMongodb, SiMysql, SiPostgresql, SiPython,
  SiCplusplus, SiGit, SiGithub, SiDocker, SiPostman,
  SiFigma, SiRender, SiVercel, SiNetlify, SiJsonwebtokens
} from "react-icons/si";
import { FaJava, FaServer, FaLayerGroup, FaDatabase, FaLeaf, FaHtml5, FaCss3, FaAws } from "react-icons/fa";
import { TbBrandVscode } from "react-icons/tb";

const skillIcons: Record<string, React.ReactNode> = {
  "HTML5": <FaHtml5 className="w-4 h-4" />,
  "CSS3": <FaCss3 className="w-4 h-4" />,
  "JavaScript": <SiJavascript className="w-4 h-4" />,
  "TypeScript": <SiTypescript className="w-4 h-4" />,
  "React.js": <SiReact className="w-4 h-4" />,
  "Tailwind CSS": <SiTailwindcss className="w-4 h-4" />,
  "Axios": <SiAxios className="w-4 h-4" />,
  "Node.js": <SiNodedotjs className="w-4 h-4" />,
  "Express.js": <SiExpress className="w-4 h-4" />,
  "RESTful APIs": <FaServer className="w-4 h-4" />,
  "Middleware": <FaLayerGroup className="w-4 h-4" />,
  "JWT Auth": <SiJsonwebtokens className="w-4 h-4" />,
  "MongoDB": <SiMongodb className="w-4 h-4" />,
  "MySQL": <SiMysql className="w-4 h-4" />,
  "PostgreSQL": <SiPostgresql className="w-4 h-4" />,
  "Mongoose": <FaLeaf className="w-4 h-4" />,
  "Java": <FaJava className="w-4 h-4" />,
  "Python": <SiPython className="w-4 h-4" />,
  "C++": <SiCplusplus className="w-4 h-4" />,
  "SQL": <FaDatabase className="w-4 h-4" />,
  "Git": <SiGit className="w-4 h-4" />,
  "GitHub": <SiGithub className="w-4 h-4" />,
  "Docker": <SiDocker className="w-4 h-4" />,
  "Postman": <SiPostman className="w-4 h-4" />,
  "VS Code": <TbBrandVscode className="w-4 h-4" />,
  "Figma": <SiFigma className="w-4 h-4" />,
  "AWS Basics": <FaAws className="w-4 h-4" />,
  "Render": <SiRender className="w-4 h-4" />,
  "Vercel": <SiVercel className="w-4 h-4" />,
  "Netlify": <SiNetlify className="w-4 h-4" />,
};

const skillCategories = [
  {
    title: "Frontend",
    icon: <Layout className="w-5 h-5" />,
    color: "from-accent-pink/20 to-transparent",
    border: "border-accent-pink/30",
    skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React.js", "Tailwind CSS", "Axios"],
  },
  {
    title: "Backend",
    icon: <Server className="w-5 h-5" />,
    color: "from-accent-blue/20 to-transparent",
    border: "border-accent-blue/30",
    skills: ["Node.js", "Express.js", "RESTful APIs", "Middleware", "JWT Auth"],
  },
  {
    title: "Database",
    icon: <Database className="w-5 h-5" />,
    color: "from-accent-purple/20 to-transparent",
    border: "border-accent-purple/30",
    skills: ["MongoDB", "MySQL", "PostgreSQL", "Mongoose"],
  },
  {
    title: "Programming",
    icon: <Code className="w-5 h-5" />,
    color: "from-emerald-500/20 to-transparent",
    border: "border-emerald-500/30",
    skills: ["Java", "Python", "C++", "JavaScript", "SQL"],
  },
  {
    title: "Tools & Others",
    icon: <Wrench className="w-5 h-5" />,
    color: "from-amber-500/20 to-transparent",
    border: "border-amber-500/30",
    skills: ["Git", "GitHub", "Docker", "Postman", "VS Code", "Figma", "AWS Basics"],
  },
  {
    title: "Cloud & Deployment",
    icon: <Cloud className="w-5 h-5" />,
    color: "from-cyan-500/20 to-transparent",
    border: "border-cyan-500/30",
    skills: ["Render", "Vercel", "Netlify"],
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Technical <span className="text-accent-pink">Skills</span></h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent-pink to-accent-blue mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.3 }}
              className={cn(
                "glass-card p-6 relative overflow-hidden group",
                category.border
              )}
            >
              <div className={cn(
                "absolute top-0 left-0 w-full h-full bg-gradient-to-br opacity-50 transition-opacity group-hover:opacity-100",
                category.color
              )} />
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium bg-white/5 border border-white/10 rounded-md text-text-gray transition-colors hover:text-white hover:bg-white/10 hover:border-white/20 cursor-default"
                    >
                      {skillIcons[skill]}
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
