import { motion } from "motion/react";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "OpenVoice CMS",
    description: "An AI-powered collaborative publishing platform built with the MERN stack, featuring secure authentication, role-based access, and seamless content management.",
    image: "https://i.ibb.co/67CCHLR3/Screenshot-192.png",
    tech: ["MERN Stack", "JSON Web Token (JWT)", "Clerks", "Gemini Api", "ImageKit Api", "quill.js"],
    github: "https://github.com/Vansh-Tanwra505/OpenVoice-Platform",
    live: "https://open-voice-platform.vercel.app/"
  },
  {
    title: "CodeMeet - Technical Interview Platform",
    description: "A platform for conducting technical interviews with real-time code editing and collaboration features including video conferencing and chat.",
    image: "https://i.ibb.co/7JNTRwx4/Screenshot-195.png",
    tech: ["ReactJS", "Node.js", "Express.js", "MongoDB", "Stream.io", "Piston API", "TailwindCSS"],
    github: "https://github.com/Vansh-Tanwra505/CodeMeet-App",
    live: "https://codemeet-technical-interview-platform.onrender.com/"
  },
  {
    title: "WorldAtlas – Country Information Platform",
    description: "A responsive React application that fetches real-time country data using the REST Countries API, featuring dynamic search, region filtering, and an intuitive user interface.",
    image: "https://i.ibb.co/zVj4tGqy/Screenshot-194.png",
    tech: ["JavaScript", "React 19", "Tailwind CSS", "Axios", "APIs"],
    github: "https://github.com/Vansh-Tanwra505/World-Atlas-React",
    live: "https://ibv-world-atlas.netlify.app/"
  },
  {
    title: "Shield Nature - Sustainable E-Cart",
    description: "A Sustainable (frontend focused) e-commerce platform for selling products that are environmentally friendly and promote sustainable practices.",
    image: "https://i.ibb.co/Z6RFXsF0/Screenshot-193.png",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://pratyaksh15.github.io/ShieldNature/",
    live: "https://pratyaksh15.github.io/ShieldNature/"
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured <span className="text-accent-purple">Projects</span></h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent-purple to-accent-pink mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.3 }}
              className="glass-card group overflow-hidden flex flex-col h-full"
            >
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-accent-purple/20 group-hover:bg-transparent transition-colors z-10" />
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              
              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-accent-pink transition-colors">
                  {project.title}
                </h3>
                <p className="text-text-gray text-sm leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t) => (
                    <span key={t} className="px-2 py-1 text-xs font-medium bg-white/5 rounded-md text-accent-blue border border-white/10">
                      {t}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center gap-4 pt-4 border-t border-white/10 mt-auto">
                  <a 
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-white hover:text-accent-purple transition-colors"
                  >
                    <Github size={18} /> Code
                  </a>
                  <a 
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-white hover:text-accent-pink transition-colors ml-auto"
                  >
                    <ExternalLink size={18} /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
