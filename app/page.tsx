"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring } from "framer-motion";
import { 
  Menu, X, Phone, Mail, Linkedin, Github, Instagram, 
  ExternalLink, Award
} from "lucide-react";

// --- CONFIGURATION & DATA ---
const NAV_ITEMS = ['ABOUT', 'SKILLS', 'EXPERIENCE', 'PORTFOLIO', 'CONTACT'];

const SKILLS = {
    tech: [
      { name: "Next.js", img: "/icons/nextjs.png" }, 
      { name: "React.js", img: "/icons/react.png" },
      { name: "Laravel", img: "/icons/laravel.png" },
      { name: "PHP", img: "/icons/php.png" },
      { name: "Python", img: "/icons/phyton.jpg" },
      { name: "Firebase", img: "/icons/firebase.png" },
      { name: "Firestore", img: "/icons/firestore.png" },
    ],
    creative: [
      { name: "Figma", img: "/icons/figma.png" },
      { name: "Blender", img: "/icons/blender.png" },
      { name: "Photoshop", img: "/icons/photoshop.png" },
      { name: "After Effects", img: "/icons/aftereffects.png" },
      { name: "Premiere Pro", img: "/icons/premiere.png" },
      { name: "CapCut", img: "/icons/capcut.png" },
      { name: "Canva", img: "/icons/canva.jpg" },
    ],
    professional: [
      "Operational Management", "Financial Reporting (Excel)", "Team Leadership",
      "English (Fluent)", "Conflict Resolution & Negotiation", "Event Project Management"
    ]
  };
  
  const EXPERIENCE = [
    {
      role: "Property Operations Coordinator",
      period: "July 2025 - Dec 2025",
      points: [
        "Acted as the strategic liaison between the Owner, On-site Staff, and Tenants.",
        "Managed cash flow, rent collection, and produced Monthly Financial Reports via Excel.",
        "Handled property marketing and resolved tenant complaints effectively."
      ]
    },
    {
      role: "Outlet Staff - KEJASU",
      period: "Sep 2024 - Dec 2024",
      points: [
        "Executed end-to-end operations across 5 branch outlets.",
        "Responsible for inventory management, product preparation, cashier duties, and store closing.",
        "Developed strong service excellence and physical work endurance."
      ]
    },
    {
      role: "Freelance Graphic Designer & Web Developer",
      period: "2024 - Present",
      points: [
        "Delivering high-quality visual designs and functional web development solutions for clients."
      ]
    }
  ];
  
  const ORGANIZATION = [
    { name: "BEM KEMAKOM UPI", role: "Organizational Development Staff (2025-2026)", img: "/org/bem.jpg", imgPos: "center 30%" },
    { name: "BMAIL", role: "Project Lead (Chairman)", img: "/org/bmail.jpg", imgPos: "center 50%" },
    { name: "MOKAPRODI", role: "Head of Division", img: "/org/mokaprodi.jpeg", imgPos: "center 30%" },
    { name: "KLT", role: "Head of Division", img: "/org/klt.jpg" },
    { name: "PLASA", role: "Head of Division", img: "/org/plasa.jpg", imgPos: "center 97%" },
    { name: "P2M", role: "Event Staff", img: "/org/p2m.jpeg", imgPos: "center 39%" },
    { name: "COSION", role: "Event Staff", img: "/org/cosion.jpg", imgPos: "center 54%" },
  ];
  
  const PROJECTS = [
    { title: "TOP 5 MUSIC", desc: "Website to post your personal top 5 ranking of music and get connect with each user.", img: "/projects/music.png", link: "https://top-5-music-foks.vercel.app/" },
    { title: "PORTOFOLIO WEBSITE", desc: "Portfolio that describes most of myself in form of a website.", img: "/projects/portofolio.png", imgPos: "center", link: "#" },
    { title: "SURUHSURUH.COM", desc: "Website to see order a service in various field with system simmiliar to online drivers app.", img: "/projects/suruh.png", link: "https://github.com/ramentrash4/suruhsuruh.app" },
    { title: "BLOODY THRONE MOVIE", desc: "Responsible as writer, director, head of editing division at the movie.", img: "/projects/movie.jpeg", link: "https://drive.google.com/file/d/1jp8Xq74HRvdYplcWwkur_0a629Kv7-7q/view?usp=sharing" },
    { title: "PLASA RECAP VIDEO", desc: "creator of the video recap of the 1st period of new student cadre development.", img: "/projects/recap.jpeg", link: "https://drive.google.com/file/d/1c4apVXgYy26wTm9h0EMUe4ZbgS5a2FJm/view?usp=sharing" },
    { title: "INDOMARET 3D MODEL", desc: "3D model of Indomaret mini market with interior.", img: "/projects/indomaret.png", link: "https://drive.google.com/drive/folders/1fBB2QA5deOxY3s2fSmaDNOgARepme3uJ?usp=sharing" },
    { title: "FOOTBALL STADIUM 3D MODEL", desc: "3D model of fictional Football Stadium.", img: "/projects/stadium.jpg", link: "https://drive.google.com/drive/folders/17S6kLXJjRorxMIK93zyHAwEvF-sMuDYb?usp=sharing" },
    { title: "POSTER DESIGN OF BMAIL", desc: "One of poster design created at BMAIL.", img: "/projects/poster.png", imgPos: "center 1%", link: "https://drive.google.com/file/d/1YI9Wh8aXydxMs7PDIkyA1hLVx7LddUvq/view?usp=sharing" },
    { title: "2D ANIMATION", desc: "2D Animation that explain about song  titled “Imagine” by John Lennon.", img: "/projects/animation.jpeg", link: "https://drive.google.com/file/d/1tJ1ZptGV9kYrpINIYPd1i6lErjGAd-9A/view?usp=sharing" },
  ];
  
  const CONTACTS = [
    { icon: <Phone size={32}/>, label: "WhatsApp", val: "+62 859-1102-24715", link: "https://wa.me/62859110224715" },
    { icon: <Instagram size={32}/>, label: "Instagram", val: "@ramentrash4", link: "https://instagram.com/ramentrash4" },
    { icon: <Github size={32}/>, label: "Github", val: "ramentrash4", link: "https://github.com/ramentrash4" },
    { icon: <Linkedin size={32}/>, label: "LinkedIn", val: "Mirza Fayzul Haq", link: "https://linkedin.com/in/mirza-fayzul-haq" },
    { icon: <Mail size={32}/>, label: "Email", val: "faizulhaqmirza@gmail.com", link: "mailto:faizulhaqmirza@gmail.com" },
  ];


// --- VISUAL COMPONENTS ---

const AmbientBackground = () => (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#061E29]">
        <motion.div 
            animate={{ x: [0, 100, 0], y: [0, -50, 0], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#5F9598] rounded-full blur-[150px] opacity-30"
        />
        <motion.div 
            animate={{ x: [0, -100, 0], y: [0, 50, 0], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#1D546D] rounded-full blur-[150px] opacity-30"
        />
        <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}></div>
    </div>
);

const SectionTitle = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div className="mb-12 md:mb-16 relative z-10">
    {subtitle && <span className="text-[#5F9598] font-bold tracking-[0.3em] text-xs md:text-sm uppercase mb-3 block">{subtitle}</span>}
    <h2 className="text-3xl md:text-5xl font-black text-[#F3F4F4] relative inline-block tracking-tight font-montserrat">
      {title}
      <span className="absolute -bottom-2 md:-bottom-3 left-0 w-16 md:w-24 h-1.5 bg-gradient-to-r from-[#5F9598] to-transparent rounded-full"></span>
    </h2>
  </div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = NAV_ITEMS.map(item => item.toLowerCase());
      const scrollPosition = window.scrollY + 200;
      for (const section of sections) {
        const element = document.getElementById(section === 'portfolio' ? 'projects' : section); 
        if (element && element.offsetTop <= scrollPosition && (element.offsetTop + element.offsetHeight) > scrollPosition) {
          setActiveSection(section === 'projects' ? 'portfolio' : section);
        }
      }
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled 
        ? "bg-[#061E29]/80 backdrop-blur-md border-b border-[#5F9598]/20 shadow-lg py-4" 
        : "bg-transparent border-transparent py-6"
    }`}>
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="relative w-32 h-10 md:w-40 md:h-12 cursor-pointer transition-transform hover:scale-105"> 
           <Image src="/jot-space-logo.png" alt="JOT Logo" fill className="object-contain object-left" priority unoptimized />
        </div>
        
        <div className="hidden md:flex gap-8 items-center">
          {NAV_ITEMS.map((item) => (
            <a 
              key={item} 
              href={`#${item === 'PORTFOLIO' ? 'projects' : item.toLowerCase()}`}
              className={`text-xs font-bold tracking-[0.2em] transition-all py-2 relative group ${
                activeSection === item.toLowerCase() ? "text-[#5F9598]" : "text-[#F3F4F4] hover:text-[#5F9598]"
              }`}
            >
              {item}
              <span className={`absolute bottom-0 left-0 h-0.5 bg-[#5F9598] transition-all duration-300 ${
                activeSection === item.toLowerCase() ? "w-full shadow-[0_0_8px_#5F9598]" : "w-0 group-hover:w-full"
              }`}></span>
            </a>
          ))}
        </div>

        <button 
          onClick={() => window.open('https://drive.google.com/file/d/19xxtopD40r2B1lodMFrNaJKSIVJ38-15/view?usp=sharing')} 
          className="hidden md:block bg-gradient-to-r from-[#F3F4F4] to-[#cbd5e1] text-[#061E29] px-6 py-2 rounded-full text-xs font-bold hover:shadow-[0_0_20px_rgba(95,149,152,0.4)] hover:scale-105 transition-all duration-300"
        >
          DOWNLOAD CV
        </button>

        <button className="md:hidden text-[#F3F4F4]" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isOpen && (
        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} className="md:hidden bg-[#061E29]/95 backdrop-blur-xl border-t border-[#5F9598]/20 absolute w-full left-0 shadow-2xl">
          <div className="flex flex-col p-8 gap-6 items-center">
            {NAV_ITEMS.map((item) => (
              <a key={item} href={`#${item === 'PORTFOLIO' ? 'projects' : item.toLowerCase()}`} onClick={() => setIsOpen(false)} className="text-[#F3F4F4] font-bold text-lg tracking-widest hover:text-[#5F9598]">{item}</a>
            ))}
          </div>
        </motion.div>
      )}
    </nav>
  );
};

export default function Portfolio() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <div className="min-h-screen bg-[#061E29] text-[#F3F4F4] font-montserrat selection:bg-[#5F9598] selection:text-[#061E29] overflow-x-hidden">
      <AmbientBackground />
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#5F9598] to-white z-[60] origin-left shadow-[0_0_10px_#5F9598]" style={{ scaleX }} />
      <Navbar />

      <main className="relative z-10">
        
        {/* 1. HERO & ABOUT SECTION */}
        <section id="about" className="relative pb-20 px-6 md:px-12 container mx-auto min-h-screen flex flex-col justify-center pt-28 md:pt-32 lg:pt-48">
          
          {/* Layer 1: Hero Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 relative z-20 mb-8 lg:mb-0 pointer-events-none">
             <div className="lg:col-start-6 lg:col-span-7 text-left lg:text-right pointer-events-auto pb-4 lg:pb-16 pt-8 lg:pt-0">
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                  <div className="inline-flex items-center gap-2 bg-[#061E29]/40 backdrop-blur-sm border border-[#5F9598]/30 px-4 py-1.5 rounded-full mb-6 ml-0 lg:ml-auto w-fit hover:border-[#5F9598] transition-colors shadow-lg">
                    <span className="w-2 h-2 rounded-full bg-[#5F9598] animate-pulse"></span>
                    <span className="text-[#5F9598] text-[10px] font-black tracking-widest uppercase">
                      FULLSTACK DEVELOPER & OPS SPECIALIST
                    </span>
                  </div>
                  
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-6 text-white drop-shadow-2xl">
                    High-Achieving <br/> IT Student with <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5F9598] via-white to-[#5F9598] animate-gradient bg-[length:200%_auto]">Field-Tested Grit</span>
                  </h1>
                  
                  <p className="text-[#F3F4F4]/80 text-base md:text-lg leading-relaxed max-w-xl lg:ml-auto">
                    I combine <span className="text-[#5F9598] font-bold">technical precision</span> with operational resilience. 
                    A Computer Science student with a <span className="text-white font-bold">3.82 GPA</span>, actively managing property operations, F&B outlets, and leading campus organizations.
                  </p>
                </motion.div>
             </div>
          </div>

          {/* Layer 2: About Card & Mobile Photo Logic */}
          <div className="relative z-10 mt-0 lg:mt-0 flex flex-col items-center">
            
            {/* REVISI MOBILE 1: Foto Diri muncul di Mobile (Clean & Grounded) */}
            <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                className="lg:hidden relative w-full h-[400px] -mt-12 -mb-20 z-0 overflow-visible"
            >
                <div className="relative w-full h-full">
                    <Image 
                        src="/hero-portrait.png" 
                        alt="Muhammad Mirza Fayzul Haq"
                        fill
                        className="object-contain object-bottom"
                        priority
                    />
                    {/* FIXED GRADIENT: Menggunakan absolute inset-x-0 bottom-0 agar tidak terpotong di kiri/kanan */}
                    <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#061E29] to-transparent z-10"></div>
                </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }}
              className="bg-[#1D546D]/60 backdrop-blur-xl rounded-[2.5rem] p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-white/10 relative flex flex-col lg:flex-row items-end group hover:border-[#5F9598]/30 transition-all duration-500 w-full z-10" 
            >
              
                {/* Desktop Photo Logic */}
                <div className="hidden lg:block w-full lg:w-5/12 relative order-1 lg:order-1 h-[400px] lg:h-auto flex justify-center mb-6 lg:mb-0 self-stretch">
                    <div className="absolute bottom-[-2.6rem] left-1/2 -translate-x-1/2 lg:left-auto lg:right-1 lg:translate-x-0 w-[450px] lg:w-[115%] lg:h-[330%] z-30 pointer-events-none"> 
                      <div className="relative w-full h-full">
                         <Image 
                           src="/hero-portrait.png" 
                           alt="Muhammad Mirza Fayzul Haq"
                           fill
                           className="object-contain object-bottom drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)]"
                           priority
                         />
                      </div>
                    </div>
                </div>

                {/* About Content (Right) */}
                <div className="w-full lg:w-7/12 order-2 lg:order-2 lg:pl-12 pb-2 text-[#F3F4F4] relative z-40">
                  <h3 className="text-3xl font-bold mb-4 inline-block border-b-4 border-[#5F9598] pb-1">ABOUT ME</h3>
                  
                  <div className="text-sm md:text-base leading-loose font-medium text-justify text-[#F3F4F4]/90 mb-6">
                    <p>
                        For me, a great developer isn&apos;t just someone who writes code in a room, but someone who understands <span className="text-[#5F9598] font-bold">real-world friction</span>. 
                        As a 3rd-semester Computer Science Education student at UPI, I maintain a <span className="text-white font-bold">3.82 GPA</span> while actively working in the field. 
                        From managing boarding house finances to handling F&B service operations, I have trained my adaptability and leadership skills alongside my technical growth.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 mt-4 items-center">
                    {[
                      "3.82 / 4.00 Current GPA (UPI)",
                      "MarkPlus Certified Entrepreneurial Marketing",
                      "1 Year Operational Exp"
                    ].map((badge, i) => (
                      <div key={i} className="flex items-center gap-2 px-4 py-2 bg-[#5F9598] text-[#061E29] text-[10px] md:text-xs font-bold rounded-xl shadow-[0_5px_15px_rgba(95,149,152,0.3)] hover:-translate-y-1 hover:bg-white hover:text-[#1D546D] transition-all duration-300 border border-white/20">
                        <Award size={14} /> {badge}
                      </div>
                    ))}
                  </div>
                </div>

            </motion.div>
          </div>
        </section>

        {/* 2. SKILLS ARSENAL */}
        <section id="skills" className="py-24 px-6 md:px-12 container mx-auto">
          <SectionTitle title="SKILLS ARSENAL" subtitle="MY TOOLKIT" />
          
          <div className="flex flex-col gap-8">
            <div className="grid md:grid-cols-2 gap-8">
              
              {/* Tech Stack */}
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-[#1D546D]/30 backdrop-blur-md p-8 rounded-[2rem] border border-[#F3F4F4]/5 hover:border-[#5F9598]/40 transition-all duration-500 hover:shadow-[0_0_30px_rgba(95,149,152,0.1)]">
                <h3 className="text-xl font-bold mb-6 text-[#5F9598] flex items-center gap-2">
                    <span className="w-2 h-8 bg-[#5F9598] rounded-full"></span> Tech Stack
                </h3>
                <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                  {SKILLS.tech.map((s, i) => (
                    <motion.div whileHover={{ scale: 1.1 }} key={i} className="flex flex-col items-center gap-2 cursor-pointer group">
                        <div className="bg-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-[0_0_15px_rgba(255,255,255,0.5)] transition-all p-2">
                            <div className="relative w-9 h-9"> 
                                <Image src={s.img} alt={s.name} fill className="object-contain" unoptimized/> 
                            </div>
                        </div>
                        <span className="text-[#F3F4F4] text-[10px] font-bold text-center tracking-wide uppercase opacity-70 group-hover:opacity-100 group-hover:text-[#5F9598] transition-all">{s.name}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Creative Tools */}
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-[#1D546D]/30 backdrop-blur-md p-8 rounded-[2rem] border border-[#F3F4F4]/5 hover:border-[#5F9598]/40 transition-all duration-500 hover:shadow-[0_0_30px_rgba(95,149,152,0.1)]">
                <h3 className="text-xl font-bold mb-6 text-[#5F9598] flex items-center gap-2">
                    <span className="w-2 h-8 bg-[#5F9598] rounded-full"></span> Creative Tools
                </h3>
                <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                  {SKILLS.creative.map((s, i) => (
                    <motion.div whileHover={{ scale: 1.1 }} key={i} className="flex flex-col items-center gap-2 cursor-pointer group">
                        <div className="bg-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-[0_0_15px_rgba(255,255,255,0.5)] transition-all p-2"> 
                            <div className="relative w-9 h-9"> 
                                <Image src={s.img} alt={s.name} fill className="object-contain" unoptimized/>
                            </div>
                        </div>
                        <span className="text-[#F3F4F4] text-[10px] font-bold text-center tracking-wide uppercase opacity-70 group-hover:opacity-100 group-hover:text-[#5F9598] transition-all">{s.name}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
            
            {/* Professional Skills */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-[#1D546D]/10 backdrop-blur-sm p-8 rounded-[2rem] border border-white/5">
               <h3 className="text-xl font-bold mb-6 text-[#5F9598] flex items-center gap-2">
                    <span className="w-2 h-8 bg-[#5F9598] rounded-full"></span> Professional Skills
               </h3>
               <div className="flex flex-wrap gap-3">
                 {SKILLS.professional.map((s, i) => (
                   <span key={i} className="px-5 py-2.5 bg-[#061E29]/80 text-[#F3F4F4] text-xs font-bold tracking-wide rounded-full border border-[#5F9598]/30 hover:bg-[#5F9598] hover:text-[#061E29] hover:shadow-[0_0_15px_#5F9598] transition-all cursor-default whitespace-normal text-center flex-grow md:flex-grow-0">
                     {s}
                   </span>
                 ))}
               </div>
            </motion.div>
          </div>
        </section>

        {/* 3. PROFESSIONAL EXPERIENCE */}
        <section id="experience" className="py-24 px-6 md:px-12 container mx-auto">
          <SectionTitle title="PROFESSIONAL EXPERIENCE" subtitle="CAREER PATH" />
          <div className="relative pl-8 md:pl-12 border-l-2 border-[#1D546D] space-y-12">
            {EXPERIENCE.map((exp, i) => (
              <motion.div 
                initial={{ opacity: 0, x: -20 }} 
                whileInView={{ opacity: 1, x: 0 }} 
                viewport={{ once: true }} 
                transition={{ delay: i * 0.1 }}
                key={i} 
                className="relative group"
              >
                <div className="absolute -left-[41px] md:-left-[57px] top-0 w-6 h-6 bg-[#061E29] border-[4px] border-[#5F9598] rounded-full group-hover:scale-150 group-hover:bg-[#5F9598] transition-all shadow-[0_0_10px_#5F9598]"></div>
                
                <div className="bg-[#1D546D]/10 hover:bg-[#1D546D]/30 p-6 rounded-3xl border border-transparent hover:border-[#5F9598]/20 transition-all duration-300">
                    <h3 className="text-2xl font-bold text-white group-hover:text-[#5F9598] transition-colors">{exp.role}</h3>
                    <span className="text-xs font-black bg-[#5F9598]/20 text-[#5F9598] px-3 py-1 rounded-md mt-2 inline-block mb-4 border border-[#5F9598]/20">{exp.period}</span>
                    <ul className="text-[#F3F4F4]/80 text-sm md:text-base leading-relaxed space-y-2 list-disc ml-4 marker:text-[#5F9598]">
                        {exp.points.map((point, idx) => (
                            <li key={idx}>{point}</li>
                        ))}
                    </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 4. LEADERSHIP & ORGANIZATION */}
        <section className="py-24 px-4 md:px-12 container mx-auto overflow-hidden">
          <div className="px-2 md:px-0"><SectionTitle title="LEADERSHIP & ORGANIZATION" subtitle="CAMPUS LIFE (UPI)" /></div>
          
          {/* REVISI MOBILE 2: Menggunakan Mask Image (CSS Standard) agar fade rapi dan tidak terpotong padding */}
          <div className="relative w-full">
             <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory px-4 md:px-0 pb-10 md:pb-0 -mx-4 md:mx-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] [mask-image:linear-gradient(to_right,black_85%,transparent_100%)] md:[mask-image:none]">
                {ORGANIZATION.map((org, i) => {
                const isFeatured = i === 0;
                return (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        key={i} 
                        className={`relative rounded-2xl overflow-hidden group shadow-xl border border-[#F3F4F4]/5 hover:border-[#5F9598]/50 transition-all flex-shrink-0 w-[85vw] md:w-auto snap-center ${
                            isFeatured ? "md:col-span-2 lg:col-span-3 min-h-[400px]" : "min-h-[350px]"
                        }`}
                    >
                    <Image 
                        src={org.img} 
                        alt={org.name} 
                        fill 
                        className="object-cover group-hover:scale-105 transition-transform duration-700" 
                        unoptimized 
                        style={{ objectPosition: (org as any).imgPos || 'center' }}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#061E29] via-[#061E29]/60 to-transparent opacity-90 transition-opacity"></div>
                    
                    <div className="absolute bottom-0 w-full p-4 md:p-6 z-10 flex flex-col justify-end h-full">
                        <div className="bg-[#061E29]/60 backdrop-blur-md border border-[#5F9598]/30 p-5 md:p-6 rounded-xl hover:bg-[#061E29]/80 transition-colors">
                            <h4 className={`font-bold text-white mb-1 ${isFeatured ? "text-2xl md:text-4xl" : "text-xl"}`}>
                                {org.name}
                            </h4>
                            <p className={`text-[#5F9598] font-bold tracking-wide ${isFeatured ? "text-lg mt-2" : "text-xs"}`}>
                                {org.role}
                            </p>
                            {isFeatured && (
                                <p className="mt-4 text-[#F3F4F4]/80 text-sm md:text-base max-w-2xl hidden md:block">
                                    Leading and organizing strategic developments within the student executive board, ensuring seamless execution of campus-wide initiatives.
                                </p>
                            )}
                        </div>
                    </div>
                    </motion.div>
                );
                })}
             </div>
          </div>
        </section>

        {/* 5. FEATURED PROJECTS */}
        <section id="projects" className="py-24 px-4 md:px-12 container mx-auto">
          <div className="px-2 md:px-0"><SectionTitle title="FEATURED PROJECTS" subtitle="SELECTED WORKS" /></div>
          
          <div className="relative w-full">
             <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12 overflow-x-auto md:overflow-visible snap-x snap-mandatory px-4 md:px-0 pb-10 md:pb-0 -mx-4 md:mx-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] [mask-image:linear-gradient(to_right,black_85%,transparent_100%)] md:[mask-image:none]">
                {PROJECTS.map((proj, i) => (
                <a key={i} href={proj.link} target="_blank" rel="noopener noreferrer" className="block group flex-shrink-0 w-[85vw] md:w-auto snap-center">
                    <motion.div whileHover={{ y: -10 }} className="bg-[#1D546D]/20 rounded-2xl overflow-hidden border border-[#F3F4F4]/5 relative h-[350px] md:h-80 shadow-lg group-hover:shadow-[#5F9598]/20 transition-all">
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061E29] to-[#061E29]/30 lg:bg-[#061E29]/90 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-all duration-500 z-10 flex flex-col justify-end lg:justify-center items-center p-6 text-center backdrop-blur-[0px] lg:backdrop-blur-sm">
                        <h3 className="text-xl font-black text-[#5F9598] mb-1 lg:mb-2 uppercase translate-y-0 lg:translate-y-4 lg:group-hover:translate-y-0 transition-transform duration-500">{proj.title}</h3>
                        <p className="text-xs text-[#F3F4F4] mb-4 translate-y-0 lg:translate-y-4 lg:group-hover:translate-y-0 transition-transform duration-500 delay-100">{proj.desc}</p>
                        <span className="text-xs font-bold text-white border-b border-white pb-1 flex items-center gap-1 hover:text-[#5F9598] hover:border-[#5F9598] transition-colors">VIEW PROJECT <ExternalLink size={12}/></span>
                    </div>

                    <div className="relative w-full h-full">
                        <Image src={proj.img} alt={proj.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" unoptimized style={{ objectPosition: (proj as any).imgPos || 'center' }}/>
                    </div>
                    </motion.div>
                </a>
                ))}
             </div>
          </div>
          <div className="w-full bg-[#1D546D]/20 border border-[#5F9598]/30 rounded-2xl p-8 text-center hover:bg-[#5F9598]/10 transition-colors">
            <h3 className="text-[#5F9598] font-black tracking-[0.3em] text-lg md:text-xl animate-pulse">AND MUCH MORE IN THE FUTURE</h3>
          </div>
        </section>

        {/* 6. CONTACT / COLLABORATE */}
        <section id="contact" className="py-24 px-6 md:px-12 container mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="bg-[#1D546D] rounded-[3rem] pt-12 px-6 pb-0 md:pt-20 md:px-20 md:pb-0 relative overflow-hidden flex flex-col md:flex-row items-center shadow-2xl border-t border-white/10"
          >
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#5F9598]/30 blur-[80px] rounded-full pointer-events-none"></div>

            <div className="md:w-1/2 z-20 relative pb-12 md:pb-20">
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-8 leading-[0.9] tracking-tighter drop-shadow-xl">
                Let&apos;s <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5F9598] to-white">Collaborate!</span>
              </h2>
              <p className="text-[#F3F4F4]/90 text-lg md:text-2xl mb-12 border-l-[6px] border-[#5F9598] pl-8 max-w-lg font-medium bg-[#061E29]/20 py-4 pr-4 rounded-r-xl backdrop-blur-sm">
                I am ready to adapt quickly, whether for technical roles or managerial tasks. Let&apos;s discuss how I can contribute to your team.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10"> 
                {CONTACTS.map((c, i) => (
                  <motion.a whileHover={{ scale: 1.05 }} key={i} href={c.link} target="_blank" className="flex items-center gap-5 group w-fit">
                    <div className="w-16 h-16 rounded-full bg-[#061E29] flex items-center justify-center text-[#5F9598] group-hover:bg-[#5F9598] group-hover:text-[#061E29] transition-all duration-300 flex-shrink-0 shadow-[0_0_20px_rgba(0,0,0,0.3)] border border-[#5F9598]/30">
                      {c.icon}
                    </div>
                    <div>
                      <div className="text-xs md:text-sm font-bold text-[#F3F4F4]/60 uppercase tracking-widest mb-1">{c.label}</div>
                      <div className="text-lg md:text-xl font-bold text-white break-all md:break-normal group-hover:text-[#5F9598] transition-colors">{c.val}</div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="hidden lg:block absolute bottom-[-20px] right-[-50px] w-[300px] md:w-[600px] lg:w-[110%] h-[50%] md:h-[110%] z-10 pointer-events-none opacity-20 md:opacity-100 mix-blend-overlay md:mix-blend-normal lg:left-[19rem]"> 
               <div className="relative w-full h-full">
                  <Image 
                    src="/contact-portrait.png" 
                    alt="Contact Me"
                    fill
                    className="object-contain object-bottom"
                    unoptimized
                  />
               </div>
            </div>
          </motion.div>

          <div className="text-center mt-12">
            <p className="text-[10px] md:text-xs text-[#F3F4F4]/40 font-bold tracking-widest uppercase">Copyright © 2026 JOT Space. Portofolio of Muhammad Mirza Fayzul Haq</p>
          </div>
        </section>

      </main>
    </div>
  );
}