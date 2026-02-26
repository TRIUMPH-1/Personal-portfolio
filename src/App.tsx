import { motion, AnimatePresence } from 'motion/react';
import { Github, Linkedin, Mail, ExternalLink, Code2, User, Briefcase, MessageSquare, X, CheckCircle2, Globe, Terminal, Palette, Settings, Cpu } from 'lucide-react';
import { useState, useEffect } from 'react';

interface Project {
  title: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  challenges: string;
  outcomes: string;
}

const ProjectModal = ({ project, isOpen, onClose }: { project: Project | null, isOpen: boolean, onClose: () => void }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-zinc-900/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-[2rem] shadow-2xl"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 z-10 p-2 rounded-full bg-zinc-100 hover:bg-zinc-200 transition-colors"
            >
              <X size={20} />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="h-64 md:h-full relative">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 md:p-12">
                <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2 block">{project.category}</span>
                <h2 className="text-4xl font-display font-medium mb-6">{project.title}</h2>
                
                <div className="space-y-8">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-900 mb-3">Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map(tech => (
                        <span key={tech} className="px-3 py-1 bg-zinc-100 text-zinc-600 text-xs font-medium rounded-full">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-900 mb-3">The Challenge</h4>
                    <p className="text-zinc-600 text-sm leading-relaxed">{project.challenges}</p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-900 mb-3">The Outcome</h4>
                    <p className="text-zinc-600 text-sm leading-relaxed">{project.outcomes}</p>
                  </div>
                </div>

                <div className="mt-10 pt-8 border-t border-zinc-100 flex gap-4">
                  <button className="flex-1 py-3 bg-zinc-900 text-white rounded-xl font-medium text-sm hover:scale-[1.02] transition-transform flex items-center justify-center gap-2">
                    <ExternalLink size={16} />
                    Live Demo
                  </button>
                  <button className="flex-1 py-3 border border-zinc-200 rounded-xl font-medium text-sm hover:bg-zinc-50 transition-colors flex items-center justify-center gap-2">
                    <Github size={16} />
                    View Code
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-4 glass shadow-sm' : 'py-6 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.span 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl font-bold tracking-tighter"
        >
          PORTFOLIO.
        </motion.span>
        <div className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest">
          {['About', 'Projects', 'Skills', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-zinc-500 transition-colors">
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

const Hero = () => (
  <section className="min-h-screen flex flex-col justify-center px-6 pt-20">
    <div className="max-w-7xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="inline-block px-3 py-1 bg-zinc-900 text-white text-[10px] font-bold uppercase tracking-widest mb-6">
          CSE Graduate | Web Developer | Graphic Designer
        </span>
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-medium leading-[0.9] tracking-tight mb-8 text-balance">
          Imam <br />
          <span className="italic text-zinc-400">Hossain</span>
        </h1>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <p className="max-w-xl text-lg text-zinc-600 leading-relaxed">
            A Computer Science graduate from BRAC University with a strong foundation in web development 
            and a passion for graphic design. I bridge the gap between functional code and 
            aesthetic user experiences.
          </p>
          <div className="flex gap-4">
            <a href="#projects" className="px-8 py-4 bg-zinc-900 text-white rounded-full font-medium hover:scale-105 transition-transform">
              View Work
            </a>
            <div className="flex gap-2">
              <a href="https://github.com/TRIUMPH-1" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-full border border-zinc-200 flex items-center justify-center hover:bg-white transition-colors">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/imam-hossain-a10366249/" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-full border border-zinc-200 flex items-center justify-center hover:bg-white transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="py-32 px-6">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-4 block">About Me</span>
          <h2 className="text-5xl font-display font-medium mb-8 text-balance">Biography</h2>
          <div className="space-y-6 text-zinc-600 text-lg leading-relaxed">
            <p>
              I am a Computer Science graduate from BRAC University with a deep-rooted passion for creating digital solutions that are as functional as they are beautiful. My journey in tech is driven by a curiosity for how things work and a desire to make them work better for people.
            </p>
            <p>
              With a strong foundation in the Software Development Life Cycle (SDLC) and system workflows, I approach every project with a meticulous eye for detail and a commitment to quality. I believe that the best applications are those that seamlessly blend technical excellence with intuitive user experiences.
            </p>
          </div>
          
          <div className="mt-12">
            <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-900 mb-4">My Motto</h4>
            <p className="text-3xl font-display italic text-zinc-400">
              "Code with Purpose, Design with Passion."
            </p>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-square rounded-[3rem] overflow-hidden">
            <img 
              src="/ImamHossain.jpg" 
              alt="Imam Hossain" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-10 -left-10 glass p-8 rounded-3xl max-w-xs shadow-xl">
            <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-900 mb-4">Hobbies</h4>
            <ul className="space-y-3">
              {['Graphic Design', 'Motion Graphics', 'Digital Illustration', 'Exploring Tech Trends'].map((hobby) => (
                <li key={hobby} className="flex items-center gap-3 text-sm font-medium text-zinc-600">
                  <CheckCircle2 size={16} className="text-zinc-400" />
                  {hobby}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

interface ProjectCardProps {
  project: Project;
  index: number;
  onLearnMore: (p: Project) => void;
  key?: string | number;
}

const ProjectCard = ({ project, index, onLearnMore }: ProjectCardProps) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="group"
  >
    <div className="relative aspect-[16/10] overflow-hidden rounded-3xl mb-6">
      <img 
        src={project.image} 
        alt={project.title} 
        className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-8 text-center">
        <p className="text-white text-sm leading-relaxed mb-6">{project.description}</p>
        <button 
          onClick={() => onLearnMore(project)}
          className="px-6 py-2 bg-white text-zinc-900 rounded-full text-xs font-bold uppercase tracking-widest hover:scale-105 transition-transform"
        >
          Learn More
        </button>
      </div>
    </div>
    <div className="flex justify-between items-start">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2 block">{project.category}</span>
        <h3 className="text-2xl font-display font-medium group-hover:underline underline-offset-4">{project.title}</h3>
      </div>
      <button 
        onClick={() => onLearnMore(project)}
        className="md:hidden p-2 rounded-full border border-zinc-200"
      >
        <ExternalLink size={16} />
      </button>
    </div>
  </motion.div>
);

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const projects: Project[] = [
    {
      title: "Wanderer",
      category: "Full Stack Development",
      description: "A tour booking application using Node.js backend to manage authentication, payments, and data security, with MongoDB for efficient storage.",
      image: "/Wanderer.png",
      technologies: ["Node.js", "Express", "MongoDB", "Stripe API", "JWT"],
      challenges: "Implementing a secure and robust payment system while maintaining a seamless user experience for booking multiple tours simultaneously.",
      outcomes: "Successfully launched a platform that handles real-time bookings, secure user authentication, and automated email confirmations."
    },
    {
      title: "Lifey",
      category: "Laravel PHP",
      description: "An application developed in Laravel for managing vaccinations, focusing on streamlined data entry and user management.",
      image: "/Lifey.png",
      technologies: ["PHP", "Laravel", "MySQL", "Bootstrap", "Eloquent ORM"],
      challenges: "Designing a database schema that could handle complex vaccination schedules and historical records while remaining performant.",
      outcomes: "Created a centralized system used by healthcare providers to track patient vaccinations, reducing manual paperwork by 40%."
    },
    {
      title: "Pulmonary Disease Detection",
      category: "Deep Learning / CNN",
      description: "A CNN-based model built to detect TB, Pneumonia, and COVID-19 from chest X-ray images with high accuracy.",
      image: "https://picsum.photos/seed/medical/1200/800",
      technologies: ["Python", "TensorFlow", "Keras", "OpenCV", "Matplotlib"],
      challenges: "Dealing with imbalanced datasets and ensuring the model generalizes well across different X-ray machine outputs.",
      outcomes: "Achieved over 95% accuracy in detecting multiple pulmonary conditions, providing a valuable secondary screening tool for radiologists."
    }
  ];

  const handleLearnMore = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <section id="projects" className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-20">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-4 block">Portfolio</span>
            <h2 className="text-5xl font-display font-medium">Featured Projects</h2>
          </div>
          <p className="hidden md:block text-zinc-500 max-w-xs text-sm">
            A selection of academic and personal projects demonstrating full-stack capabilities and deep learning integration.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <ProjectCard 
              key={project.title}
              index={index}
              project={project}
              onLearnMore={handleLearnMore}
            />
          ))}
        </div>
      </div>
      <ProjectModal 
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
};

const Education = () => (
  <section className="py-32 px-6 bg-zinc-50">
    <div className="max-w-7xl mx-auto">
      <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-4 block">Journey</span>
      <h2 className="text-5xl font-display font-medium mb-20">Education</h2>
      <div className="space-y-12">
        {[
          {
            degree: "Bachelor of Science in Computer Science",
            institution: "BRAC University",
            period: "2020 – 2024",
            location: "Dhaka"
          },
          {
            degree: "Higher Secondary Certificate",
            institution: "BAF Shaheen College (Tejgaon)",
            period: "2019",
            location: "Dhaka"
          },
          {
            degree: "Secondary School Certificate",
            institution: "Ideal School & College (Motijheel)",
            period: "2017",
            location: "Dhaka"
          }
        ].map((edu, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-center justify-between border-b border-zinc-200 pb-12 last:border-0"
          >
            <div>
              <h3 className="text-2xl font-display font-medium mb-2">{edu.degree}</h3>
              <p className="text-zinc-500">{edu.institution}</p>
            </div>
            <div className="mt-4 md:mt-0 text-right">
              <span className="font-mono text-sm font-medium bg-zinc-200 px-3 py-1 rounded-full">{edu.period}</span>
              <p className="text-xs uppercase tracking-widest text-zinc-400 mt-2">{edu.location}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Skills = () => {
  const skillCategories = [
    { 
      name: 'Web Development', 
      icon: <Globe size={24} />,
      items: ['HTML', 'CSS', 'React.js', 'Node.js', 'PHP', 'Laravel', 'TypeScript', 'MongoDB'],
      color: 'bg-blue-50 text-blue-600',
      span: 'lg:col-span-2'
    },
    { 
      name: 'Programming', 
      icon: <Terminal size={24} />,
      items: ['JavaScript', 'Python', 'PHP'],
      color: 'bg-emerald-50 text-emerald-600',
      span: 'lg:col-span-1'
    },
    { 
      name: 'Design Tools', 
      icon: <Palette size={24} />,
      items: ['Adobe Photoshop', 'Adobe After Effects', 'Adobe Premiere Pro', 'Figma'],
      color: 'bg-purple-50 text-purple-600',
      span: 'lg:col-span-1'
    },
    { 
      name: 'Technical Tools', 
      icon: <Settings size={24} />,
      items: ['Git & GitHub', 'Postman', 'Virtualbox', 'VS Code'],
      color: 'bg-orange-50 text-orange-600',
      span: 'lg:col-span-2'
    },
  ];

  return (
    <section id="skills" className="py-32 px-6 bg-zinc-50/50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-4 block">Expertise</span>
            <h2 className="text-5xl font-display font-medium mb-6">Technical Toolkit</h2>
            <p className="text-zinc-600 text-lg leading-relaxed">
              A comprehensive blend of engineering precision and creative vision. 
              I leverage these tools to build robust, scalable, and visually stunning digital products.
            </p>
          </div>
          <div className="flex gap-4">
            <div className="px-6 py-3 rounded-2xl bg-white border border-zinc-100 shadow-sm flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-medium text-sm text-zinc-600">Always Learning</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, i) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className={`${category.span} group relative p-8 rounded-[2.5rem] bg-white border border-zinc-100 shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden`}
            >
              {/* Decorative background element */}
              <div className={`absolute -right-10 -top-10 w-40 h-40 rounded-full ${category.color} opacity-10 group-hover:scale-150 transition-transform duration-700`} />
              
              <div className="relative z-10">
                <div className={`w-14 h-14 rounded-2xl ${category.color} flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                  {category.icon}
                </div>
                
                <h3 className="text-2xl font-display font-medium mb-6">{category.name}</h3>
                
                <div className="flex flex-wrap gap-2">
                  {category.items.map((item, idx) => (
                    <motion.span
                      key={item}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: (i * 0.1) + (idx * 0.05) }}
                      className="px-4 py-2 bg-zinc-50 text-zinc-600 text-xs font-bold uppercase tracking-widest rounded-xl group-hover:bg-white group-hover:shadow-sm transition-all duration-300 border border-transparent group-hover:border-zinc-100"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Bottom accent line */}
              <div className={`absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-700 ${category.color.split(' ')[0]}`} />
            </motion.div>
          ))}
          
          {/* Certification Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-3 p-8 rounded-[2.5rem] bg-zinc-900 text-white flex flex-col md:flex-row items-center justify-between gap-8 mt-6"
          >
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center">
                <Cpu className="text-white" size={32} />
              </div>
              <div>
                <h4 className="text-xl font-display font-medium">Professional Certifications</h4>
                <p className="text-zinc-400 text-sm">Validating expertise through industry-recognized standards.</p>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                { label: 'SDLC Job Ready', icon: <CheckCircle2 size={16} /> },
                { label: 'SQA Career Launchpad', icon: <CheckCircle2 size={16} /> },
                { label: 'Excel Essentials', icon: <CheckCircle2 size={16} /> }
              ].map((cert) => (
                <div key={cert.label} className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3 hover:bg-white/10 transition-colors cursor-default">
                  {cert.icon}
                  <span className="text-sm font-medium">{cert.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => (
  <section id="contact" className="py-32 px-6 bg-zinc-900 text-white rounded-[3rem] mx-4 mb-4">
    <div className="max-w-7xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      >
        <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-6 block">Get in touch</span>
        <h2 className="text-5xl md:text-7xl font-display font-medium mb-12 text-balance">
          Let's build something <br />
          <span className="italic">extraordinary</span> together.
        </h2>
        <div className="flex flex-col items-center gap-8">
          <a 
            href="mailto:imamhossainofficial25@gmail.com" 
            className="inline-flex items-center gap-3 text-2xl md:text-4xl font-display hover:underline underline-offset-8 decoration-zinc-500"
          >
            imamhossainofficial25@gmail.com
            <ExternalLink size={32} className="text-zinc-500" />
          </a>
          <div className="flex gap-6 mt-4">
            <a href="https://www.linkedin.com/in/imam-hossain-a10366249/" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white transition-colors font-medium tracking-widest uppercase text-xs">LinkedIn</a>
            <a href="https://github.com/TRIUMPH-1" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white transition-colors font-medium tracking-widest uppercase text-xs">GitHub</a>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 px-6">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 border-t border-zinc-200 pt-12">
      <span className="text-sm font-bold tracking-tighter">PORTFOLIO.</span>
      <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-zinc-400">
        <a href="https://www.linkedin.com/in/imam-hossain-a10366249/" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900">LinkedIn</a>
        <a href="https://github.com/TRIUMPH-1" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900">GitHub</a>
        <a href="mailto:imamhossainofficial25@gmail.com" className="hover:text-zinc-900">Email</a>
      </div>
      <span className="text-xs text-zinc-400">© 2024 All rights reserved.</span>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Education />
      <Skills />
      <Contact />
      <Footer />
    </div>
  );
}
