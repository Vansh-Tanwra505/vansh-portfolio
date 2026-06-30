import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";

const certifications = [
  {
    name: "Career Essentials in Generative AI",
    organization: "Microsoft & LinkedIn",
    date: "",
    link: "https://drive.google.com/file/d/1it3ouubxNiQoiIH3Nl2q_8NOGa6TFkUU/view?usp=drive_link",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg"
  },
  {
    name: "Career Essentials in Software Development",
    organization: "Microsoft & LinkedIn",
    date: "",
    link: "https://drive.google.com/file/d/1PNKNn49Z1aNpTMAlEWYKucS21EdCLtgM/view?usp=drive_link",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg"
  },
  {
    name: "GitHub Professional Certificate",
    organization: "GitHub & LinkedIn",
    date: "",
    link: "https://drive.google.com/file/d/1AU2dp-o624WUNkQOLEVoAOrteweVPKfP/view?usp=drive_link",
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/91/Octicons-mark-github.svg"
  },
  {
    name: "SQL (Intermediate) Skill Certification",
    organization: "HackerRank",
    date: "",
    link: "https://drive.google.com/file/d/1afQnbEJbJy07pFqWsXytCLZ5SnYLBv6Z/view?usp=drive_link",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/40/HackerRank_Icon-1000px.png"
  },
  {
    name: "JavaScript (Basic) Skill Certification",
    organization: "HackerRank",
    date: "",
    link: "https://drive.google.com/file/d/1SqfZOHlha2PJ1f7UYpOY1htNcuOYZEOo/view?usp=drive_link",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/40/HackerRank_Icon-1000px.png"
  },
  {
    name: "AWS Certificate",
    organization: "LinkedIn Learning",
    date: "",
    link: "https://drive.google.com/file/d/1bph6A4UxXJbokN4EF0qwQerh60dah_9e/view?usp=drive_link",
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg"
  }
];

export function Certifications() {
  return (
    <section id="certifications" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Licenses & <span className="text-accent-blue">Certifications</span></h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent-blue to-accent-pink mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.3 }}
              className="glass-card p-6 flex flex-col group hover:-translate-y-2"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center p-2.5 group-hover:bg-white/10 transition-colors shrink-0">
                  <img src={cert.logo} alt={cert.organization} className={`w-full h-full object-contain ${(cert.name.includes('GitHub') || cert.name.includes('AWS')) ? 'invert brightness-0' : ''}`} referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg leading-tight mb-2">{cert.name}</h3>
                  <p className="text-text-gray text-sm">{cert.organization}</p>
                </div>
              </div>
              
              <div className="mt-auto pt-4 border-t border-white/10 flex items-center justify-end">
                <a 
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm font-medium text-accent-blue hover:text-accent-purple transition-colors"
                >
                  View Credential <ExternalLink size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
