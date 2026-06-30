import { motion } from "motion/react";
import { TypeAnimation } from "react-type-animation";
import { Github, Linkedin, Mail, Code2, Database, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-12 px-6">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-6"
        >
          <div className="space-y-2">
            <h2 className="text-xl md:text-2xl font-medium text-accent-blue">Hello, I'm</h2>
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
              Vansh Tanwar
            </h1>
            <div className="text-2xl md:text-3xl font-semibold text-text-gray h-[40px]">
              <TypeAnimation
                sequence={[
                  "MERN Stack Developer",
                  2000,
                  "React Developer",
                  2000,
                  "Java Developer",
                  2000,
                  "Backend Developer",
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="text-transparent bg-clip-text bg-gradient-to-r from-accent-purple to-accent-pink"
              />
            </div>
          </div>

          <p className="text-lg text-text-gray max-w-lg leading-relaxed">
            I build scalable full-stack web applications and AI-powered solutions with a strong focus on clean code, performance, and exceptional user experiences.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <a href="https://drive.google.com/file/d/1SkEq-f1AWSoqtLnAHGigCq3c2dEPD1ok/view?usp=drivesdk" target="_blank" rel="noopener noreferrer" className="px-8 py-3 rounded-full bg-accent-purple text-white font-medium transition-all hover:shadow-[0_0_20px_rgba(176,38,255,0.4)] hover:bg-accent-purple/90">
              View Resume
            </a>
          </div>

          <div className="flex items-center gap-6 pt-8">
            <SocialLink href="https://github.com/Vansh-Tanwra505" icon={<Github size={22} />} />
            <SocialLink href="https://www.linkedin.com/in/vanshtanwar/" icon={<Linkedin size={22} />} />
            <SocialLink href="mailto:vanshtanwar1410@gmail.com" icon={<Mail size={22} />} />
          </div>
        </motion.div>

        {/* Right Content - Profile Image & Floating Icons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative flex justify-center items-center h-[400px] md:h-[500px]"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full p-2 bg-gradient-to-tr from-accent-purple via-accent-pink to-accent-blue animate-spin-slow" style={{ animationDuration: '10s' }}>
            <div className="w-full h-full rounded-full overflow-hidden bg-bg-dark border-4 border-bg-dark">
              <img 
                src="https://i.ibb.co/bMHBmN4p/SEL.jpg" 
                alt="Vansh Tanwar"
                className="w-full h-full object-cover rounded-full select-none pointer-events-none"
              />
            </div>
          </div>
          
          {/* Floating Icons */}
          <FloatingIcon icon={<Code2 size={24} />} className="top-10 left-10 text-[#61DAFB] bg-[#61DAFB]/10 border-[#61DAFB]/20" delay={0} />
          <FloatingIcon icon={<Terminal size={24} />} className="bottom-20 left-4 text-[#8CC84B] bg-[#8CC84B]/10 border-[#8CC84B]/20" delay={1} />
          <FloatingIcon icon={<Database size={24} />} className="top-20 right-10 text-[#47A248] bg-[#47A248]/10 border-[#47A248]/20" delay={2} />
          <FloatingIcon icon={<Terminal size={24} />} className="bottom-10 right-20 text-[#3178C6] bg-[#3178C6]/10 border-[#3178C6]/20" delay={1.5} />
        </motion.div>
      </div>
    </section>
  );
}

function SocialLink({ href, icon, label }: { href: string; icon: React.ReactNode; label?: string }) {
  const isMailto = href.startsWith('mailto:');
  
  return (
    <a 
      href={href}
      target={isMailto ? undefined : "_blank"}
      rel={isMailto ? undefined : "noopener noreferrer"}
      className="text-text-gray hover:text-white transition-colors duration-300 hover:scale-110 relative group"
      title={label}
    >
      {icon}
      {label && (
        <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs bg-white/10 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap backdrop-blur-sm">
          {label}
        </span>
      )}
    </a>
  );
}

function FloatingIcon({ icon, className, delay }: { icon: React.ReactNode; className: string; delay: number }) {
  return (
    <motion.div
      animate={{ y: [0, -15, 0] }}
      transition={{ duration: 3, repeat: Infinity, delay, ease: "easeInOut" }}
      className={cn("absolute p-4 rounded-full backdrop-blur-md border will-change-transform", className)}
    >
      {icon}
    </motion.div>
  );
}
