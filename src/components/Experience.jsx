import React from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaExternalLinkAlt } from 'react-icons/fa';

const EXPERIENCES = [
  {
    id: "gatinova-global-transport",
    role: "Freelance Full-Stack Developer",
    company: "Gatinova Global Transport (Client Project)",
    period: "Jul 2026 – Present",
    liveUrl: "https://gatinova.com/",
    techStack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion", "Resend API"],
    responsibilities: [
      <>Developed and deployed a production web platform for <strong>Gatinova Global Transport</strong>, an international freight and logistics firm, handling quote requests, service cataloging, and container tracking navigation.</>,
      <>Built a fully responsive, high-performance UI with interactive micro-animations.</>,
      <>Implemented automated email quote workflows using the <strong>Resend API</strong> with server-side validation.</>,
      <>Optimized <strong>Core Web Vitals</strong> and SEO architecture for fast, well-indexed page loads on a live client-facing site.</>
    ]
  },
  {
    id: "apcsip-2026",
    role: "Cyber Security Intern",
    company: "Amroha Police Cyber Security Internship Program (APCSIP 2026)",
    period: "June 2026",
    responsibilities: [
      <>Developed an <strong>Email Header Analyzer</strong> cybersecurity tool.</>,
      "Worked on in-depth email forensic analysis to trace sender identities and route servers.",
      "Studied and analyzed email security concepts.",
      "Conducted cybersecurity research.",
      "Gained practical exposure to cybercrime awareness."
    ]
  }
];

export default function Experience() {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: 'easeOut' } 
    }
  };

  return (
    <section id="experience" className="py-10 md:py-14 relative">
      <div className="max-w-4xl mx-auto px-6 space-y-8">
        
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-sora tracking-tight text-white mb-4">
            Experience
          </h2>
          <div className="h-[3px] w-12 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
        </div>

        {/* Experience Cards */}
        {EXPERIENCES.map((exp) => (
          <motion.div
            key={exp.id}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="glass-premium rounded-3xl p-8 md:p-10 border border-zinc-800 relative overflow-hidden group text-left"
          >
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-primary to-accent" />
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 space-y-2 md:space-y-0">
              <div>
                <h3 className="text-xl md:text-2xl font-bold font-sora text-white">
                  {exp.role}
                </h3>
                <p className="text-sm font-semibold text-primary font-inter mt-1">
                  {exp.liveUrl ? (
                    <a
                      href={exp.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1.5 hover:underline"
                    >
                      <span>{exp.company}</span>
                      <FaExternalLinkAlt className="text-xs shrink-0" />
                    </a>
                  ) : (
                    exp.company
                  )}
                </p>
              </div>
              <div className="flex items-center space-x-2 text-zinc-500 font-inter text-xs font-semibold shrink-0">
                <FaCalendarAlt />
                <span>{exp.period}</span>
              </div>
            </div>

            {exp.techStack && exp.techStack.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-6">
                {exp.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] font-semibold font-inter text-zinc-400 bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}

            <h4 className="text-xs uppercase tracking-wider text-zinc-500 font-semibold font-inter mb-4">
              Responsibilities
            </h4>

            <ul className="space-y-3.5 font-inter">
              {exp.responsibilities.map((resp, idx) => (
                <li key={idx} className="flex items-start space-x-3">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary mt-0.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  </span>
                  <span className="text-sm text-zinc-300 font-light leading-normal">
                    {resp}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
