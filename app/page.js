"use client"
import React from 'react';
import { useRef } from 'react';
import emailjs from 'emailjs-com';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import Particles from 'react-tsparticles';
import { loadSlim } from 'tsparticles-slim';

// ---------- Replace these with your real links and images ----------
const SOCIALS = {
  github: 'https://github.com/GitZaidHub',
  linkedin: 'https://www.linkedin.com/in/moh-zaid-9121ab268/',
  email: 'mailto:mohdzaid035@gmail.com',
};

const PROJECTS = [
  {
    title: 'AI Career Navigator',
    desc: 'Smart career path predictor with a real-time AI interview assistant (voice + GPT).',
    tech: ['Next.js', 'React', 'Node', 'OpenAI', 'Web Speech API'],
    demo: '#',
    repo: 'https://github.com/GitZaidHub/MockMate',
  },
  {
    title: 'Real-Time Chat App',
    desc: 'Socket.io chat app with JWT auth and image sharing.',
    tech: ['React', 'Socket.io', 'MongoDB'],
    demo: 'https://quicktalk-chatwebapp.onrender.com/',
    repo: 'https://github.com/GitZaidHub/QuickTalk-ChatWebApp',
  },
  {
    title: 'Appify – Blog Platform',
    desc: 'Multi-user blog platform with JWT authentication and rich-text editor.',
    tech: ['MERN', 'Express', 'Tailwind'],
    demo: 'https://writeblogvibe.netlify.app/',
    repo: 'https://github.com/GitZaidHub/Appify-blogApp',
  },
];

const skills = [
  { name: 'React', level: 90 },
  { name: 'Next.js', level: 85 },
  { name: 'Tailwind', level: 88 },
  { name: 'Node.js', level: 80 },
  { name: 'MongoDB', level: 75 },
  { name: 'OpenAI', level: 70 },
];

export default function Portfolio() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_zdxnqtw",    // replace with EmailJS service ID
      "template_0yrh1n6",   // replace with EmailJS template ID
      form.current,
      "a4mwky27C5pFgoqS2"     // replace with EmailJS public key
    )
    .then(
      () => {
        alert("✅ Message sent successfully!");
        form.current.reset();
      },
      (error) => {
        alert("❌ Failed to send message. Try again.");
        console.error(error);
      }
    );
  };
  const particlesInit = async (main) => {
    // using the "slim" build (smaller bundle) which is installed in package.json
    await loadSlim(main);
  };

  return (
    <div className="relative min-h-screen bg-[#071023] text-slate-100 overflow-hidden">
      {/* Background Particles */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          background: { color: 'transparent' },
          fpsLimit: 60,
          particles: {
            color: { value: ['#6C63FF', '#00C9A7'] },
            links: { color: '#6C63FF', distance: 120, enable: true, opacity: 0.3, width: 1 },
            move: { enable: true, speed: 1.2 },
            number: { value: 60 },
            opacity: { value: 0.5 },
            shape: { type: 'circle' },
            size: { value: { min: 1, max: 4 } },
          },
          detectRetina: true,
        }}
      />

      {/* Container */}
      <div className="max-w-6xl mx-auto px-6 py-12 lg:py-20 relative z-10">
        {/* Header / Nav */}
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#6C63FF] to-[#00C9A7] flex items-center justify-center shadow-lg"> 
              <span className="font-semibold">Z</span>
            </div>
            <div>
              <h1 className="text-lg font-bold">Mohd Zaid</h1>
              <p className="text-xs text-slate-300">Full Stack Developer • AI Innovator</p>
            </div>
          </div>

          <nav className="hidden md:flex gap-6 items-center text-sm">
            <a href="#projects" className="hover:underline">Projects</a>
            <a href="#skills" className="hover:underline">Skills</a>
            <a href="#about" className="hover:underline">About</a>
            <a href="#contact" className="px-4 py-2 rounded-md bg-gradient-to-r from-[#6C63FF] to-[#00C9A7] text-black font-medium">Contact</a>
          </nav>
        </header>

        {/* Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-sm text-slate-300 mb-2">Hello — I build delightful web apps</p>
            <h2 className="text-5xl font-extrabold tracking-tight leading-tight">
              I’m <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#6C63FF] to-[#00C9A7] animate-pulse">Mohd Zaid</span>
            </h2>

            <p className="mt-4 text-slate-300 max-w-xl">
              Full Stack Developer passionate about <strong>Next.js</strong>, <strong>React</strong> and building AI-powered real-time products. I turn ideas into impactful digital experiences.
            </p>

            <div className="flex gap-4 mt-6">
              <a href="#projects" className="inline-flex items-center gap-2 px-5 py-2 rounded-md bg-transparent border border-slate-700 hover:border-[#6C63FF] transition-all">
                View Projects
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 px-5 py-2 rounded-md bg-gradient-to-r from-[#6C63FF] to-[#00C9A7] text-black font-medium hover:scale-105 transition-transform">
                Contact Me
              </a>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <a target='_blank' href={SOCIALS.github} aria-label="GitHub" className="p-3 rounded-lg bg-slate-800/60 hover:scale-110 transform transition"><Github size={18} /></a>
              <a target='_blank' href={SOCIALS.linkedin} aria-label="LinkedIn" className="p-3 rounded-lg bg-slate-800/60 hover:scale-110 transform transition"><Linkedin size={18} /></a>
              <a target='_blank' href={SOCIALS.email} aria-label="Email" className="p-3 rounded-lg bg-slate-800/60 hover:scale-110 transform transition"><Mail size={18} /></a>
            </div>

            <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }} className="mt-10 text-slate-400 text-sm">↓ Scroll to explore</motion.div>
          </motion.div>

          {/* Hero Visual */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="relative">
            <div className="rounded-2xl border border-slate-800/60 p-6 bg-gradient-to-br from-white/3 to-white/2 backdrop-blur-lg shadow-2xl">
              <h3 className="font-semibold text-lg">Featured Project</h3>
              <p className="mt-2 text-slate-300 text-sm">AI Career Navigator — an AI-driven platform helping students plan careers and practice interviews with real-time voice AI.</p>
              <div className="mt-4 flex gap-3">
                <a href="#" className="text-sm px-3 py-2 rounded-md bg-slate-900/50 hover:bg-slate-900/70">Live Demo</a>
                <a target='_blank' href="https://github.com/GitZaidHub/MockMate" className="text-sm px-3 py-2 rounded-md border border-slate-700">Source</a>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Projects */}
        <section id="projects" className="mt-24">
          <h3 className="text-3xl font-bold mb-6">Selected Projects</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROJECTS.map((p, i) => (
              <motion.article key={p.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }} className="group rounded-xl p-6 bg-slate-900/50 border border-slate-800/60 hover:border-[#6C63FF]/50 hover:shadow-[0_0_15px_#6C63FF40] transition-all">
                <h4 className="text-xl font-semibold group-hover:text-[#00C9A7] transition">{p.title}</h4>
                <p className="mt-2 text-slate-300 text-sm">{p.desc}</p>
                <div className="mt-4 flex gap-2 flex-wrap text-xs text-slate-400">
                  {p.tech.map((t) => (
                    <span key={t} className="px-2 py-1 ">{t}</span>
                  ))}
                <div className="mt-4 flex justify-center  gap-3">
                <a target='_blank' href={p.demo} className="text-sm px-3 py-2 group-hover:text-[#12debc] transition rounded-md bg-slate-900/50 hover:bg-slate-900/70">Live Demo</a>
                <a target='_blank' href={p.repo} className="text-sm px-3 py-2 group-hover:text-[#12debc] transition rounded-md border border-slate-700">Source</a>
              </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="mt-24">
          <h3 className="text-3xl font-bold mb-10">Skills</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8">
            {skills.map((skill, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex flex-col items-center text-center">
                <div className="relative w-20 h-20 mb-3">
                  <svg className="w-20 h-20 rotate-[-90deg]">
                    <circle cx="40" cy="40" r="35" stroke="#1e293b" strokeWidth="8" fill="none" />
                    <motion.circle cx="40" cy="40" r="35" stroke="#6C63FF" strokeWidth="8" fill="none" strokeLinecap="round" strokeDasharray="219.9" strokeDashoffset="219.9" animate={{ strokeDashoffset: 219.9 - (219.9 * skill.level) / 100 }} transition={{ duration: 1.5, ease: 'easeOut' }} />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold">{skill.level}%</span>
                </div>
                <p className="text-sm">{skill.name}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="about" className="mt-24 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2">
            <h3 className="text-3xl font-bold mb-4">About Me</h3>
            <p className="text-slate-300">I’m a Computer Science student and Full Stack Developer specializing in high-performance and AI-driven apps. Passionate about merging creativity and technology to build meaningful digital solutions.</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/60">
            <h4 className="font-semibold">Quick Stats</h4>
            <div className="mt-3 text-sm text-slate-300 space-y-2">
              <div>🧑‍🎓 Final Year B.Tech (CSE)</div>
              <div>🤖 Learning GenAi/LLM</div>
              <div>🚀 AI & Full Stack Projects</div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mt-24">
          <h3 className="text-3xl font-bold mb-4">Contact</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <motion.form
          ref={form}
          onSubmit={sendEmail}
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="p-6 rounded-xl bg-slate-900/40 border border-slate-800/60"
        >
          <div className="grid grid-cols-1 gap-4">
            <input
              name="user_name"
              required
              placeholder="Your name"
              className="w-full px-4 py-3 rounded-md bg-slate-800/30 placeholder:text-slate-400"
            />
            <input
              name="user_email"
              required
              type="email"
              placeholder="Your email"
              className="w-full px-4 py-3 rounded-md bg-slate-800/30 placeholder:text-slate-400"
            />
            <textarea
              name="message"
              required
              rows={6}
              placeholder="Message"
              className="w-full px-4 py-3 rounded-md bg-slate-800/30 placeholder:text-slate-400"
            />
            <button className="w-max px-5 py-2 rounded-md bg-gradient-to-r from-[#6C63FF] to-[#00C9A7] text-black font-medium hover:scale-105 transition-transform">
              Send Message
            </button>
          </div>
        </motion.form>

            <div className="p-6 rounded-xl bg-slate-900/40 border border-slate-800/60">
              <h4 className="font-semibold">Say hi 👋</h4>
              <p className="mt-2 text-slate-300">I’m available for freelance, internships, or full-time roles. Reach out on any of the platforms below.</p>
              <div className="mt-4 flex flex-col gap-3">
                <a href={SOCIALS.email} className="inline-flex items-center gap-2 text-sm p-2 rounded-md hover:bg-slate-800/30"><Mail size={16} /> <span>mohzaid035@gmail.com</span></a>
                <a href={SOCIALS.github} className="inline-flex items-center gap-2 text-sm p-2 rounded-md hover:bg-slate-800/30"><Github size={16} /> <span>GitZaidHub</span></a>
                <a href={SOCIALS.linkedin} className="inline-flex items-center gap-2 text-sm p-2 rounded-md hover:bg-slate-800/30"><Linkedin size={16} /> <span>Moh-zaid</span></a>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-16 border-t border-slate-800/60 pt-8 pb-4 flex items-center justify-between">
          <div>© {new Date().getFullYear()} Mohd Zaid</div>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="p-2 rounded-full bg-slate-800/50 hover:scale-105 transform transition"><ArrowUp size={16} /></button>
        </footer>
      </div>
    </div>
  );
}

// import React, { useState, useEffect } from 'react';
// import { Github, Linkedin, Instagram, Mail, Download, ExternalLink, ChevronUp, Code2, Database, Palette, Brain, Menu, X } from 'lucide-react';

// export default function Portfolio() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const [activeSection, setActiveSection] = useState('home');
//   const [typedText, setTypedText] = useState('');
//   const [formData, setFormData] = useState({ name: '', email: '', message: '' });
//   const [isSubmitted, setIsSubmitted] = useState(false);

//   const fullText = "Full Stack Developer | AI Innovator | Creator";

//   useEffect(() => {
//     let index = 0;
//     const timer = setInterval(() => {
//       if (index <= fullText.length) {
//         setTypedText(fullText.slice(0, index));
//         index++;
//       } else {
//         clearInterval(timer);
//       }
//     }, 50);
//     return () => clearInterval(timer);
//   }, []);

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 50);
//       const sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
//       const current = sections.find(section => {
//         const element = document.getElementById(section);
//         if (element) {
//           const rect = element.getBoundingClientRect();
//           return rect.top <= 100 && rect.bottom >= 100;
//         }
//         return false;
//       });
//       if (current) setActiveSection(current);
//     };
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const scrollToSection = (id) => {
//     document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
//     setIsMenuOpen(false);
//   };

//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setIsSubmitted(true);
//     setTimeout(() => {
//       setIsSubmitted(false);
//       setFormData({ name: '', email: '', message: '' });
//     }, 3000);
//   };

//   const projects = [
//     {
//       title: "AI Career Navigator",
//       description: "Smart career path predictor with AI-powered interview assistant. Features personalized recommendations and real-time feedback.",
//       tech: ["Next.js", "OpenAI API", "TypeScript", "Tailwind"],
//       image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=500&fit=crop",
//       link: "#",
//       github: "#"
//     },
//     {
//       title: "Real-Time Chat App",
//       description: "Full-featured chat application with Socket.io integration, JWT authentication, and image sharing capabilities.",
//       tech: ["React", "Socket.io", "Node.js", "MongoDB"],
//       image: "https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=800&h=500&fit=crop",
//       link: "#",
//       github: "#"
//     },
//     {
//       title: "Appify Blog Platform",
//       description: "Multi-user blog system with authentication, CRUD operations, and responsive design for seamless content management.",
//       tech: ["MERN Stack", "JWT", "Material UI", "Express"],
//       image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&h=500&fit=crop",
//       link: "#",
//       github: "#"
//     },
//     {
//       title: "Voice AI Assistant",
//       description: "Interactive voice-enabled AI assistant using Web Speech API with real-time transcription and response generation.",
//       tech: ["React", "OpenAI", "Web Speech API", "Tailwind"],
//       image: "https://images.unsplash.com/photo-1589254065878-42c9da997008?w=800&h=500&fit=crop",
//       link: "#",
//       github: "#"
//     }
//   ];

//   const skills = [
//     { name: "React & Next.js", level: 95, icon: <Code2 className="w-6 h-6" />, color: "from-blue-500 to-cyan-500" },
//     { name: "Node.js & Express", level: 90, icon: <Database className="w-6 h-6" />, color: "from-green-500 to-emerald-500" },
//     { name: "TypeScript", level: 88, icon: <Code2 className="w-6 h-6" />, color: "from-blue-600 to-blue-400" },
//     { name: "MongoDB", level: 85, icon: <Database className="w-6 h-6" />, color: "from-green-600 to-green-400" },
//     { name: "Tailwind CSS", level: 92, icon: <Palette className="w-6 h-6" />, color: "from-cyan-500 to-blue-500" },
//     { name: "AI Integration", level: 87, icon: <Brain className="w-6 h-6" />, color: "from-purple-500 to-pink-500" }
//   ];

//   return (
//     <div className="bg-[#0E0E10] text-white min-h-screen font-sans">
//       {/* Animated Background */}
//       <div className="fixed inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
//         <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
//       </div>

//       {/* Navigation */}
//       <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#0E0E10]/95 backdrop-blur-lg shadow-lg shadow-purple-500/10' : ''}`}>
//         <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
//           <div className="text-2xl font-bold bg-gradient-to-r from-[#6C63FF] to-[#00C9A7] bg-clip-text text-transparent">
//             MZ
//           </div>
          
//           <div className="hidden md:flex space-x-8">
//             {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => (
//               <button
//                 key={item}
//                 onClick={() => scrollToSection(item.toLowerCase())}
//                 className={`relative transition-colors hover:text-[#6C63FF] ${activeSection === item.toLowerCase() ? 'text-[#6C63FF]' : 'text-gray-300'}`}
//               >
//                 {item}
//                 {activeSection === item.toLowerCase() && (
//                   <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-[#6C63FF] to-[#00C9A7]"></span>
//                 )}
//               </button>
//             ))}
//           </div>

//           <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white">
//             {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
//           </button>
//         </div>

//         {/* Mobile Menu */}
//         {isMenuOpen && (
//           <div className="md:hidden bg-[#0E0E10]/98 backdrop-blur-lg border-t border-purple-500/20">
//             <div className="px-6 py-4 space-y-4">
//               {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => (
//                 <button
//                   key={item}
//                   onClick={() => scrollToSection(item.toLowerCase())}
//                   className="block w-full text-left text-gray-300 hover:text-[#6C63FF] transition-colors"
//                 >
//                   {item}
//                 </button>
//               ))}
//             </div>
//           </div>
//         )}
//       </nav>

//       {/* Hero Section */}
//       <section id="home" className="relative min-h-screen flex items-center justify-center px-6 pt-20">
//         <div className="max-w-7xl mx-auto text-center relative z-10">
//           <div className="mb-8 animate-fade-in">
//             <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30 backdrop-blur-sm mb-6">
//               <span className="text-sm text-gray-300">👋 Welcome to my portfolio</span>
//             </div>
//           </div>
          
//           <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
//             Hi, I'm <span className="bg-gradient-to-r from-[#6C63FF] to-[#00C9A7] bg-clip-text text-transparent">Mohd Zaid</span>
//           </h1>
          
//           <div className="h-16 mb-6">
//             <p className="text-xl md:text-2xl text-gray-300 min-h-[2rem]">
//               {typedText}<span className="animate-pulse">|</span>
//             </p>
//           </div>
          
//           <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
//             Turning ideas into impactful solutions through code and creativity.
//           </p>
          
//           <div className="flex flex-col sm:flex-row gap-4 justify-center">
//             <button
//               onClick={() => scrollToSection('projects')}
//               className="px-8 py-4 bg-gradient-to-r from-[#6C63FF] to-[#00C9A7] rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all transform hover:scale-105"
//             >
//               View Projects
//             </button>
//             <button
//               onClick={() => scrollToSection('contact')}
//               className="px-8 py-4 border-2 border-[#6C63FF] rounded-full font-semibold hover:bg-[#6C63FF]/10 transition-all"
//             >
//               Contact Me
//             </button>
//           </div>

//           <div className="mt-16 flex justify-center gap-6">
//             {[
//               { icon: <Github />, link: "#" },
//               { icon: <Linkedin />, link: "#" },
//               { icon: <Instagram />, link: "#" },
//               { icon: <Mail />, link: "#" }
//             ].map((social, idx) => (
//               <a
//                 key={idx}
//                 href={social.link}
//                 className="p-3 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 hover:border-[#6C63FF] hover:bg-[#6C63FF]/20 transition-all transform hover:scale-110"
//               >
//                 {social.icon}
//               </a>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* About Section */}
//       <section id="about" className="py-20 px-6 relative">
//         <div className="max-w-6xl mx-auto">
//           <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-[#6C63FF] to-[#00C9A7] bg-clip-text text-transparent">
//             About Me
//           </h2>
          
//           <div className="grid md:grid-cols-2 gap-12 items-center">
//             <div className="relative group">
//               <div className="absolute inset-0 bg-gradient-to-r from-[#6C63FF] to-[#00C9A7] rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
//               <div className="relative bg-gradient-to-br from-purple-900/30 to-cyan-900/30 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
//                 <div className="w-full aspect-square bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-2xl flex items-center justify-center text-6xl">
//                   👨‍💻
//                 </div>
//               </div>
//             </div>
            
//             <div className="space-y-6">
//               <p className="text-lg text-gray-300 leading-relaxed">
//                 Hi, I'm <span className="text-[#6C63FF] font-semibold">Mohd Zaid</span>, a Computer Science student and full-stack web developer passionate about building scalable apps and integrating AI into real-time user experiences.
//               </p>
              
//               <div className="space-y-4">
//                 <div className="p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
//                   <h4 className="font-semibold text-[#00C9A7] mb-2">Frontend</h4>
//                   <p className="text-gray-400 text-sm">React, Next.js, Tailwind CSS, Material UI, TypeScript</p>
//                 </div>
//                 <div className="p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
//                   <h4 className="font-semibold text-[#6C63FF] mb-2">Backend</h4>
//                   <p className="text-gray-400 text-sm">Node.js, Express, MongoDB, JWT, RESTful APIs</p>
//                 </div>
//                 <div className="p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
//                   <h4 className="font-semibold text-purple-400 mb-2">AI & Tools</h4>
//                   <p className="text-gray-400 text-sm">OpenAI API, Web Speech API, Git, VS Code, Postman, Firebase</p>
//                 </div>
//               </div>
              
//               <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#6C63FF] to-[#00C9A7] rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all transform hover:scale-105">
//                 <Download className="w-4 h-4" />
//                 Download CV
//               </button>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Skills Section */}
//       <section id="skills" className="py-20 px-6 relative">
//         <div className="max-w-6xl mx-auto">
//           <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-[#6C63FF] to-[#00C9A7] bg-clip-text text-transparent">
//             Skills & Expertise
//           </h2>
          
//           <div className="grid md:grid-cols-2 gap-8">
//             {skills.map((skill, idx) => (
//               <div key={idx} className="group">
//                 <div className="flex items-center justify-between mb-3">
//                   <div className="flex items-center gap-3">
//                     <div className={`p-2 rounded-lg bg-gradient-to-r ${skill.color}`}>
//                       {skill.icon}
//                     </div>
//                     <span className="font-semibold text-gray-200">{skill.name}</span>
//                   </div>
//                   <span className="text-[#00C9A7] font-bold">{skill.level}%</span>
//                 </div>
//                 <div className="h-3 bg-white/5 rounded-full overflow-hidden">
//                   <div
//                     className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out`}
//                     style={{ width: `${skill.level}%` }}
//                   ></div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Projects Section */}
//       <section id="projects" className="py-20 px-6 relative">
//         <div className="max-w-7xl mx-auto">
//           <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-[#6C63FF] to-[#00C9A7] bg-clip-text text-transparent">
//             Featured Projects
//           </h2>
          
//           <div className="grid md:grid-cols-2 gap-8 mb-12">
//             {projects.map((project, idx) => (
//               <div
//                 key={idx}
//                 className="group relative bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-[#6C63FF] transition-all transform hover:scale-105"
//               >
//                 <div className="relative h-48 overflow-hidden">
//                   <img
//                     src={project.image}
//                     alt={project.title}
//                     className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E10] to-transparent"></div>
//                 </div>
                
//                 <div className="p-6">
//                   <h3 className="text-xl font-bold mb-2 text-white group-hover:text-[#6C63FF] transition-colors">
//                     {project.title}
//                   </h3>
//                   <p className="text-gray-400 mb-4 text-sm">{project.description}</p>
                  
//                   <div className="flex flex-wrap gap-2 mb-4">
//                     {project.tech.map((tech, i) => (
//                       <span
//                         key={i}
//                         className="px-3 py-1 text-xs rounded-full bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30"
//                       >
//                         {tech}
//                       </span>
//                     ))}
//                   </div>
                  
//                   <div className="flex gap-4">
//                     <a
//                       href={project.link}
//                       className="flex items-center gap-2 text-sm text-[#00C9A7] hover:text-[#6C63FF] transition-colors"
//                     >
//                       <ExternalLink className="w-4 h-4" />
//                       Live Demo
//                     </a>
//                     <a
//                       href={project.github}
//                       className="flex items-center gap-2 text-sm text-[#00C9A7] hover:text-[#6C63FF] transition-colors"
//                     >
//                       <Github className="w-4 h-4" />
//                       Source Code
//                     </a>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
          
//           <div className="text-center">
//             <a
//               href="#"
//               className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#6C63FF] rounded-full font-semibold hover:bg-[#6C63FF]/10 transition-all"
//             >
//               <Github className="w-5 h-5" />
//               View All Projects on GitHub
//             </a>
//           </div>
//         </div>
//       </section>

//       {/* Experience Section */}
//       <section id="experience" className="py-20 px-6 relative">
//         <div className="max-w-4xl mx-auto">
//           <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-[#6C63FF] to-[#00C9A7] bg-clip-text text-transparent">
//             Experience & Certifications
//           </h2>
          
//           <div className="space-y-8">
//             <div className="relative p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-[#6C63FF] transition-all">
//               <div className="absolute top-6 left-0 w-1 h-16 bg-gradient-to-b from-[#6C63FF] to-[#00C9A7] rounded-r"></div>
//               <div className="ml-6">
//                 <div className="flex flex-wrap items-center gap-3 mb-2">
//                   <h3 className="text-xl font-bold text-white">Frontend Developer</h3>
//                   <span className="px-3 py-1 text-xs rounded-full bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30">
//                     Internship
//                   </span>
//                 </div>
//                 <p className="text-gray-400 mb-3">React.js • Material UI • Responsive Design</p>
//                 <p className="text-sm text-gray-500">Built modern, responsive web applications with focus on user experience and performance optimization.</p>
//               </div>
//             </div>
            
//             <div className="relative p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-[#6C63FF] transition-all">
//               <div className="absolute top-6 left-0 w-1 h-16 bg-gradient-to-b from-[#6C63FF] to-[#00C9A7] rounded-r"></div>
//               <div className="ml-6">
//                 <div className="flex flex-wrap items-center gap-3 mb-2">
//                   <h3 className="text-xl font-bold text-white">Full Stack Web Development Bootcamp</h3>
//                   <span className="px-3 py-1 text-xs rounded-full bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30">
//                     Certificate
//                   </span>
//                 </div>
//                 <p className="text-gray-400 mb-3">Instructor: Angela Yu • Platform: Udemy</p>
//                 <p className="text-sm text-gray-500">Comprehensive bootcamp covering MERN stack, authentication, APIs, deployment, and modern web development practices.</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Contact Section */}
//       <section id="contact" className="py-20 px-6 relative">
//         <div className="max-w-4xl mx-auto">
//           <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-[#6C63FF] to-[#00C9A7] bg-clip-text text-transparent">
//             Get In Touch
//           </h2>
          
//           <div className="grid md:grid-cols-2 gap-12">
//             <div className="space-y-6">
//               <p className="text-gray-300 text-lg">
//                 I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
//               </p>
              
//               <div className="space-y-4">
//                 <a href="mailto:mohdzaid@example.com" className="flex items-center gap-4 p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-[#6C63FF] transition-all group">
//                   <div className="p-3 rounded-full bg-gradient-to-r from-[#6C63FF] to-[#00C9A7] group-hover:scale-110 transition-transform">
//                     <Mail className="w-5 h-5" />
//                   </div>
//                   <div>
//                     <p className="text-sm text-gray-400">Email</p>
//                     <p className="text-white font-semibold">mohdzaid@example.com</p>
//                   </div>
//                 </a>
                
//                 <div className="flex gap-4">
//                   {[
//                     { icon: <Github className="w-5 h-5" />, link: "#", label: "GitHub" },
//                     { icon: <Linkedin className="w-5 h-5" />, link: "#", label: "LinkedIn" },
//                     { icon: <Instagram className="w-5 h-5" />, link: "#", label: "Instagram" }
//                   ].map((social, idx) => (
//                     <a
//                       key={idx}
//                       href={social.link}
//                       className="flex-1 p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-[#6C63FF] transition-all flex items-center justify-center gap-2 group"
//                       title={social.label}
//                     >
//                       <div className="group-hover:scale-110 transition-transform">
//                         {social.icon}
//                       </div>
//                     </a>
//                   ))}
//                 </div>
//               </div>
//             </div>
            
//             <div className="space-y-4">
//               <div>
//                 <input
//                   type="text"
//                   placeholder="Your Name"
//                   value={formData.name}
//                   onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//                   className="w-full px-4 py-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 focus:border-[#6C63FF] focus:outline-none text-white placeholder-gray-500 transition-all"
//                 />
//               </div>
//               <div>
//                 <input
//                   type="email"
//                   placeholder="Your Email"
//                   value={formData.email}
//                   onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//                   className="w-full px-4 py-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 focus:border-[#6C63FF] focus:outline-none text-white placeholder-gray-500 transition-all"
//                 />
//               </div>
//               <div>
//                 <textarea
//                   placeholder="Your Message"
//                   value={formData.message}
//                   onChange={(e) => setFormData({ ...formData, message: e.target.value })}
//                   rows={5}
//                   className="w-full px-4 py-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 focus:border-[#6C63FF] focus:outline-none text-white placeholder-gray-500 transition-all resize-none"
//                 ></textarea>
//               </div>
//               <button
//                 onClick={handleSubmit}
//                 className="w-full px-8 py-4 bg-gradient-to-r from-[#6C63FF] to-[#00C9A7] rounded-xl font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all transform hover:scale-105"
//               >
//                 {isSubmitted ? "Message Sent! ✓" : "Send Message"}
//               </button>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="py-8 px-6 border-t border-white/10 relative">
//         <div className="max-w-7xl mx-auto text-center text-gray-400">
//           <p>© 2025 Mohd Zaid | Built with ❤️ using React and Tailwind CSS</p>
//         </div>
//       </footer>

//       {/* Scroll to Top Button */}
//       {scrolled && (
//         <button
//           onClick={scrollToTop}
//           className="fixed bottom-8 right-8 p-4 rounded-full bg-gradient-to-r from-[#6C63FF] to-[#00C9A7] shadow-lg hover:shadow-purple-500/50 transition-all transform hover:scale-110 z-50"
//         >
//           <ChevronUp className="w-5 h-5" />
//         </button>
//       )}
//     </div>
//   );
// }