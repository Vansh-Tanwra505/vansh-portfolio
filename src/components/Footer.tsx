import { Github, Linkedin, Mail, Code2 } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-bg-darker/50 backdrop-blur-lg pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col items-center md:items-start gap-2">
          <a href="#home" className="flex items-center gap-2 text-2xl font-bold tracking-tighter text-white">
            <Code2 className="text-accent-purple" size={28} />
            Portfolio<span className="text-accent-purple">.</span>
          </a>
          <p className="text-text-gray/70 text-sm text-center md:text-left max-w-xs">
            Building digital products, brands, and experience.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-text-gray">
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#skills" className="hover:text-white transition-colors">Skills</a>
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>

        <div className="flex items-center gap-4 text-text-gray">
          <a href="https://github.com/Vansh-Tanwra505" target="_blank" rel="noopener noreferrer" className="p-2 glass rounded-full hover:text-accent-purple hover:border-accent-purple/50 transition-all">
            <Github size={18} />
          </a>
          <a href="https://www.linkedin.com/in/vanshtanwar/" target="_blank" rel="noopener noreferrer" className="p-2 glass rounded-full hover:text-accent-blue hover:border-accent-blue/50 transition-all">
            <Linkedin size={18} />
          </a>
          <a href="mailto:vanshtanwar1410@gmail.com" className="p-2 glass rounded-full hover:text-accent-pink hover:border-accent-pink/50 transition-all">
            <Mail size={18} />
          </a>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-text-gray/50">
        <p>&copy; {currentYear} Vansh Tanwar. All rights reserved.</p>
        <p>Designed & Built with React & Tailwind.</p>
      </div>
    </footer>
  );
}
