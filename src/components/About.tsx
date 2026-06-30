import { motion } from "motion/react";
import { Code2, Server, Database, BrainCircuit } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">About <span className="text-accent-blue">Me</span></h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent-purple to-accent-blue mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-accent-purple/20 to-accent-blue/20 rounded-2xl blur-2xl transform -rotate-3" />
            <img 
              src="https://d2ap5pxphtale5.cloudfront.net/webcluesinfotech/1737723875384_image-(2).jpg" 
              alt="Workspace"
              className="relative w-full h-[500px] object-cover rounded-2xl border border-white/10 shadow-2xl"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-8"
          >
            <div className="space-y-4">
              <p className="text-text-gray leading-relaxed">
                I'm a <strong className="text-white">Software Developer</strong> with a strong foundation in <strong className="text-white">Full Stack Development</strong>, specializing in the <strong className="text-white">MERN Stack</strong> and modern web technologies. I enjoy building scalable, high-performance web applications and AI-powered solutions that solve real-world problems while delivering exceptional user experiences.
              </p>
              <p className="text-text-gray leading-relaxed">
                I recently completed my <strong className="text-white">B.Tech in Information Technology</strong> from the <strong className="text-white">University School of Information, Communication and Technology (USICT), Guru Gobind Singh Indraprastha University (GGSIPU), Delhi</strong>. During my academic journey, I strengthened my problem-solving skills and gained hands-on industry experience through internships at <strong className="text-white">IBM SkillsBuild</strong> and <strong className="text-white">Plinkmind</strong>, where I worked on web development, REST APIs, AI integration, and modern development workflows.
              </p>
              <p className="text-text-gray leading-relaxed">
                I believe in writing clean, maintainable code and continuously learning new technologies. My goal is to build impactful software products, contribute to innovative engineering teams, and grow as a Software Engineer by creating scalable and user-centric digital solutions.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
