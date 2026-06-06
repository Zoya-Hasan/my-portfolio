import { useState, useEffect, useRef } from "react";
import styles from "./App.module.css";
import haveliImg from "./assets/havelistudios.PNG";
import fleurImg from "./assets/fleur.PNG";
import lalawalkImg from "./assets/lalawalk.PNG";
import modoImg from "./assets/mododesigns.PNG";
import whiteTulipImg from "./assets/whitetulip.PNG";
import picassoImg from "./assets/picassojeff.PNG";
import objectStdImg from "./assets/objectstandard.PNG";
import endeavrImg from "./assets/endeavr.PNG";

const NAV_LINKS = ["About", "Skills", "Projects", "Contact"];

const SKILLS = [
  { name: "JavaScript / React", level: 90, color: "#00FFB2" },
  { name: "ERPNext / DocTypes", level: 85, color: "#00FFB2" },
  { name: "MySQL / SQL", level: 80, color: "#FFD600" },
  { name: "WordPress / WooCommerce", level: 85, color: "#FFD600" },
  { name: "Python / Frappe", level: 88, color: "#FF6B35" },
  { name: "HTML / CSS / Responsive", level: 92, color: "#FF6B35" },
  { name: "Docker / Bench / Deploy", level: 78, color: "#00FFB2" },
  { name: "REST APIs / Integration", level: 82, color: "#FFD600" },
];

const PROJECTS = [
  {
    id: 1,
    title: "Haveli Studios",
    tag: "Australia · Dance Studio Platform",
    year: "2026",
    desc: "Developed a full-stack dance studio platform featuring class booking, user authentication, schedule management, and a custom admin dashboard. Integrated Supabase for authentication and data management, with deployment on Vercel for performance and scalability.",
    tech: ["React", "JavaScript", "CSS", "HTML", "Supabase", "Vercel"],
    color: "#00FFB2",
    accent: "#001A12",
    number: "01",
    image: haveliImg,
    link: "https://www.havelistudios.com.au/",
  },
  {
  id: 2,
  title: "Fleur",
  tag: "Fashion · E-Commerce",
  year: "2026",
  desc: "Built and customized an e-commerce experience for a footwear brand, focusing on product presentation, responsive shopping experiences, and conversion-focused user journeys.",
  tech: ["Shopify", "Liquid", "JavaScript", "CSS"],
  color: "#FFD600",
  accent: "#1A1500",
  number: "02",
  image: fleurImg,
  link: "https://www.wearfleur.com/#",
},

{
  id: 3,
  title: "Lala Walk",
  tag: "UAE · Footwear Brand",
  year: "2025",
  desc: "Developed a WordPress website for a footwear brand, creating a modern shopping experience with strong visual storytelling, responsive layouts, and optimized performance.",
  tech: ["WordPress", "PHP", "WooCommerce", "JavaScript", "CSS"],
  color: "#FF6B35",
  accent: "#1A0800",
  number: "03",
  image: lalawalkImg,
  link: "https://lalawalk.com/",
},

{
  id: 4,
  title: "Modo Design",
  tag: "USA · Architecture & Interior Design",
  year: "2024",
  desc: "Designed and developed a premium WordPress website showcasing architectural and interior design projects through immersive galleries, clean layouts, and refined user experiences.",
  tech: ["WordPress", "PHP", "Elementor", "JavaScript", "CSS"],
  color: "#B44FFF",
  accent: "#0D001A",
  number: "04",
  image: modoImg,
  link: "https://mododesignny.com/",
},

{
  id: 5,
  title: "White Tulip Events",
  tag: "Australia · Event Planning",
  year: "2025",
  desc: "Created an elegant WordPress website for an event planning business featuring service showcases, curated galleries, inquiry workflows, and a seamless mobile experience.",
  tech: ["WordPress", "PHP", "Elementor", "JavaScript", "CSS"],
  color: "#00D4FF",
  accent: "#001219",
  number: "05",
  image: whiteTulipImg,
  link: "https://whitetulip.events/",
},

{
  id: 6,
  title: "Picasso Jeff",
  tag: "USA · Scalp Micropigmentation",
  year: "2025",
  desc: "Built a lead-generation focused WordPress website highlighting treatments, client transformations, testimonials, and consultation booking pathways.",
  tech: ["WordPress", "PHP", "Elementor", "JavaScript", "CSS"],
  color: "#FF3D9A",
  accent: "#1A0010",
  number: "06",
  image: picassoImg,
  link: "https://picassojeff.com/",
},

{
  id: 7,
  title: "Object Standard",
  tag: "Pakistan · 3D Printing & Product Design",
  year: "2026",
  desc: "Developed a WordPress website for a 3D printing and product design company, showcasing manufacturing capabilities, custom solutions, and portfolio projects through a modern digital presence.",
  tech: ["WordPress", "PHP", "Elementor", "JavaScript", "CSS"],
  color: "#7CFF6B",
  accent: "#081A00",
  number: "07",
  image: objectStdImg,
  link: "https://objectstandard.com.pk/",
},

{
  id: 8,
  title: "Endeavr",
  tag: "Technology · Corporate Website",
  year: "2025",
  desc: "Developed and maintained a corporate WordPress website presenting digital solutions, software services, and company capabilities with a focus on performance and usability.",
  tech: ["WordPress", "PHP", "Elementor", "JavaScript", "CSS"],
  color: "#FF8A00",
  accent: "#1A0D00",
  number: "08",
  image: endeavrImg,
  link: "https://endeavr.info/",
},
];

const GLITCH_CHARS = "!@#$%^&*<>?/\\|{}[]0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function useGlitchText(text, active) {
  const [display, setDisplay] = useState(text);
  const iterRef = useRef(0);
  const frameRef = useRef(null);
  useEffect(() => {
    if (!active) {
      const id = setTimeout(() => setDisplay(text), 0);
      return () => clearTimeout(id);
    }
    iterRef.current = 0;
    const animate = () => {
      setDisplay(text.split("").map((char, i) => {
        if (char === " ") return " ";
        if (i < iterRef.current) return text[i];
        return GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
      }).join(""));
      if (iterRef.current < text.length) {
        iterRef.current += 0.4;
        frameRef.current = setTimeout(animate, 30);
      } else {
        setDisplay(text);
      }
    };
    animate();
    return () => clearTimeout(frameRef.current);
  }, [active, text]);
  return display;
}

function useIntersection(ref, threshold = 0.15) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref && ref.current;
    if (!node) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    obs.observe(node);
    return () => {
      if (node) obs.unobserve(node);
      obs.disconnect();
    };
  }, [ref, threshold]);
  return visible;
}

function SkillBar({ name, level, color, delay }) {
  const ref = useRef();
  const visible = useIntersection(ref, 0.1);
  return (
    <div ref={ref} className={styles.skillBarContainer}>
      <div className={styles.skillBarLabel}>
        <span className={styles.skillName}>{name}</span>
        <span className={styles.skillPercentage} style={{ color }}>{level}%</span>
      </div>
      <div className={styles.skillBarTrack}>
        <div 
          className={`${styles.skillBarFill} ${visible ? styles.skillBarFillVisible : ""}`}
          style={{
            background: `linear-gradient(90deg, ${color}88, ${color})`,
            transitionDelay: `${delay}ms`,
            boxShadow: `0 0 12px ${color}66`,
          }} 
        />
      </div>
    </div>
  );
}

function ProjectCard({ project, index }) {
  const [flipped, setFlipped] = useState(false);
  const ref = useRef();
  const visible = useIntersection(ref, 0.08);
  const screenshotStyle = project.image
    ? { backgroundImage: `url(${project.image})` }
    : { background: `linear-gradient(135deg, ${project.color}22, ${project.accent}88)` };

  const handleToggleFlip = (e) => {
    if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) {
      e.preventDefault();
      setFlipped(!flipped);
    }
  };

  return (
    <a
      ref={ref}
      href={project.link || "#"}
      target={project.link && project.link !== "#" ? "_blank" : undefined}
      rel={project.link && project.link !== "#" ? "noreferrer noopener" : undefined}
      aria-label={`Open ${project.title}`}
      className={`${styles.projectCardLink} ${visible ? styles.projectCardVisible : ""}`}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      onFocus={() => setFlipped(true)}
      onBlur={() => setFlipped(false)}
      onClick={handleToggleFlip}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div
        className={`${styles.projectCard} ${flipped ? styles.projectCardHovered : ""}`}
        style={{
          borderColor: flipped ? project.color : "#222",
          background: flipped ? project.accent : "rgba(9, 9, 9, 0.95)",
          boxShadow: flipped ? `0 0 60px ${project.color}18, inset 0 0 60px ${project.color}08` : "none",
        }}
      >
        <div className={`${styles.projectCardInner} ${flipped ? styles.projectCardInnerFlipped : ""}`}>
          <div className={styles.projectCardFront}>
            <div
              className={styles.projectCardOverlay}
              style={{
                background: flipped ? `radial-gradient(ellipse at 80% 20%, ${project.color}15 0%, transparent 55%)` : "none",
              }}
            />
            <div className={styles.projectCardHeader}>
              <span className={styles.projectTag} style={{ color: project.color }}>{project.tag}</span>
              <span className={styles.projectYear}>{project.year}</span>
            </div>
            <div className={styles.projectTitleRow}>
              <span className={styles.projectNumber}>{project.number}</span>
              <h3
                className={styles.projectTitle}
                style={{
                  color: flipped ? project.color : "#fff",
                  textShadow: flipped ? `0 0 30px ${project.color}66` : "none",
                }}
              >
                {project.title}
              </h3>
            </div>
            <p className={styles.projectDesc}>{project.desc}</p>
            <div className={styles.projectTechList}>
              {project.tech.map(t => (
                <span
                  key={t}
                  className={styles.projectTechTag}
                  style={{
                    color: flipped ? project.color : "#555",
                    borderColor: flipped ? project.color + "55" : "#2a2a2a",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className={styles.projectCardBack} style={screenshotStyle}>
            <span className={styles.projectScreenshotLabel}>Live website screenshot</span>
          </div>
        </div>
      </div>
    </a>
  );
}

function Cursor() {
  const [isTouch, setIsTouch] = useState(
    () => !window.matchMedia('(hover: hover) and (pointer: fine)').matches
  );
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trail, setTrail] = useState([]);
  const [clicked, setClicked] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const onChange = e => setIsTouch(!e.matches);
    mq.addEventListener('change', onChange);
    if (!mq.matches) return () => mq.removeEventListener('change', onChange);
    const move = e => {
      setPos({ x: e.clientX, y: e.clientY });
      setTrail(prev => [...prev.slice(-8), { x: e.clientX, y: e.clientY, id: Date.now() }]);
    };
    const down = () => setClicked(true);
    const up = () => setClicked(false);
    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    return () => { mq.removeEventListener('change', onChange); window.removeEventListener("mousemove", move); window.removeEventListener("mousedown", down); window.removeEventListener("mouseup", up); };
  }, []);
  if (isTouch) return null;
  return (
    <>
      {trail.map((t, i) => (
        <div 
          key={t.id} 
          className={styles.cursorTrail}
          style={{
            left: t.x - 3, 
            top: t.y - 3, 
            width: 6, 
            height: 6,
            opacity: (i + 1) / trail.length * 0.3,
            transform: `scale(${(i + 1) / trail.length})`,
          }} 
        />
      ))}
      <div 
        className={styles.cursorOuter}
        style={{
          left: pos.x - 20, 
          top: pos.y - 20,
          transform: clicked ? "scale(0.6)" : "scale(1)",
        }} 
      />
      <div 
        className={styles.cursorInner}
        style={{
          left: pos.x - 3, 
          top: pos.y - 3,
        }} 
      />
    </>
  );
}

function FloatingGrid() {
  return (
    <div className={styles.floatingGrid}>
      <svg width="100%" height="100%" className={styles.gridSvg}>
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#00FFB2" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
  );
}

function ScanLines() {
  return <div className={styles.scanLines} />;
}

function HeroSection() {
  const [glitchActive, setGlitchActive] = useState(false);
  const nameDisplay = useGlitchText("ZOYA HASAN", glitchActive);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let t;
    const trigger = () => { setGlitchActive(true); t = setTimeout(() => setGlitchActive(false), 800); };
    trigger();
    const interval = setInterval(trigger, 5000);
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll);
    return () => { clearInterval(interval); clearTimeout(t); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <section id="hero" className={styles.heroSection}>
      <div className={`${styles.heroOrbitCircle} ${styles.heroOrbitLarge}`} style={{ transform: `rotate(${scrollY * 0.05}deg)` }} />
      <div className={`${styles.heroOrbitCircle} ${styles.heroOrbitMedium}`} style={{ transform: `rotate(${-scrollY * 0.08}deg)` }} />
      <div className={`${styles.heroOrbitCircle} ${styles.heroOrbitSmall}`} />

      <div className={styles.heroContent}>
        <div className={styles.heroSubtitle}>
          <div className={styles.heroSubtitleLine} />
          <span className={styles.heroSubtitleText}>Full Stack Developer</span>
        </div>

        <h1 className={styles.heroTitle}>
          <span className={styles.heroTitleName}>{nameDisplay}</span>
        </h1>

        <div className={styles.heroTagline}>
          <span className={styles.heroTaglineStroke}>FROM CONCEPT</span>
          <span className={styles.heroTaglineColored}>TO DEPLOYMENT</span>
        </div>

        <p className={styles.heroDescription}>
          Developing scalable web applications, business systems, and custom ERP solutions using React, JavaScript, Python, and ERPNext. Passionate about clean architecture, seamless user experiences, and delivering solutions that drive real business value.
        </p>

        <div className={styles.heroButtons}>
          <a href="#projects" onClick={e => { e.preventDefault(); document.getElementById("projects").scrollIntoView({ behavior: "smooth" }); }}
            className={styles.heroBtn}
            onMouseEnter={e => { e.target.style.background = "#FFD600"; }}
            onMouseLeave={e => { e.target.style.background = "#00FFB2"; }}>
            View Work <span>↗</span>
          </a>
          <a href="#contact" onClick={e => { e.preventDefault(); document.getElementById("contact").scrollIntoView({ behavior: "smooth" }); }}
            className={`${styles.heroBtn} ${styles.heroBtnSecondary}`}
            onMouseEnter={e => { e.target.style.borderColor = "#00FFB2"; }}
            onMouseLeave={e => { e.target.style.borderColor = "#00FFB233"; }}>
            Contact Me
          </a>
        </div>
      </div>

      {/* <div className={styles.heroFooter}>
        {["AVAILABLE FOR WORK", "REMOTE · WORLDWIDE", "2024"].map(t => (
          <span key={t}>{t}</span>
        ))}
      </div> */}

      <div className={styles.heroPulse}>
        <div className={styles.heroPulseBar} />
      </div>
    </section>
  );
}

function AboutSection() {
  const ref = useRef();
  const visible = useIntersection(ref, 0.1);
  const stats = [
    { value: "Full Stack Development", label: "React • JavaScript • Python" },
    { value: "ERP & Automation", label: "ERPNext • Frappe • REST APIs" },
    { value: "Web & E-Commerce", label: "WordPress • WooCommerce" },
    { value: "Deployment & Optimization", label: "Docker • Bench • MySQL" },
  ];
  return (
    <section id="about" ref={ref} className={styles.aboutSection}>
      <div className={`${styles.sectionDivider} ${styles.aboutDivider}`} />
      <div className={styles.aboutGrid}>
        <div className={`${styles.aboutLeft} ${visible ? styles.aboutLeftVisible : styles.aboutLeftHidden}`}>
          <div className={styles.aboutHeading}>
            <div className={styles.aboutHeadingLine} />
            <span className={styles.aboutHeadingText}>About</span>
          </div>
          <h2 className={styles.aboutMainTitle}>
            CRAFTING<br />
            <span className={styles.aboutTitleStroke}>DIGITAL</span><br />
            EXPERIENCES
          </h2>
          <p className={`${styles.aboutText} ${styles.aboutPara}`}>
            I build modern web applications and ERP solutions that solve real business challenges. With expertise across frontend development, backend systems, API integrations, and deployment workflows, I deliver end-to-end solutions that are scalable, efficient, and user-focused.
          </p>
          <p className={styles.aboutText}>
            Currently developing custom ERPNext solutions and full-stack applications while helping businesses establish and optimize their digital platforms through WordPress and WooCommerce.
          </p>
        </div>

        <div className={`${styles.aboutRight} ${visible ? styles.aboutRightVisible : styles.aboutRightHidden}`}>
          <div className={styles.aboutStatGrid}>
            {stats.map((s, i) => (
              <div key={s.label} className={`${styles.aboutStatBox} ${i % 2 === 0 ? styles.aboutStatBoxAlt : ""}`}>
                <div className={styles.aboutStatValue}>{s.value}</div>
                <div className={styles.aboutStatLabel}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
function SkillsSection() {
  const ref = useRef();
  const visible = useIntersection(ref, 0.1);
  return (
    <section id="skills" ref={ref} className={styles.skillsSection}>
      <div className={`${styles.sectionDivider} ${styles.skillsDivider}`} />
      <div className={styles.skillsHeader}>
        <div className={styles.skillsHeading}>
          <div className={styles.skillsHeadingLine} />
          <span className={styles.skillsHeadingText}>Stack</span>
        </div>
        <h2 className={`${styles.skillsTitle} ${visible ? styles.skillsTitleVisible : styles.skillsTitleHidden}`}>
          TECHNICAL<br /><span className={styles.aboutTitleStroke}>ARSENAL</span>
        </h2>
        <div className={styles.skillsGrid}>
          {SKILLS.map((skill, i) => (
            <SkillBar key={skill.name} {...skill} delay={i * 60} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className={styles.projectsSection}>
      <div className={`${styles.sectionDivider} ${styles.projectsDivider}`} />
      <div className={styles.projectsHeader}>
        <div className={styles.projectsHeading}>
          <div className={styles.projectsHeadingLine} />
          <span className={styles.projectsHeadingText}>Work</span>
        </div>
        <h2 className={styles.projectsTitle}>
          SELECTED<br /><span className={styles.aboutTitleStroke}>PROJECTS</span>
        </h2>
        <div className={styles.projectsGrid}>
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const ref = useRef();
  const visible = useIntersection(ref, 0.15);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const links = [
    { label: "GitHub", url: "#", icon: "↗" },
    { label: "LinkedIn", url: "#", icon: "↗" },
  ];
  const currentYear = new Date().getFullYear();

  const handleSubmit = async () => {
    if (!formState.name || !formState.email || !formState.message) {
      setError("Please fill all fields");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch('https://formsubmit.co/ajax/s.zoyahasan@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          message: formState.message,
        }),
      });
      if (!res.ok) throw new Error('Send failed');
      setSent(true);
      setFormState({ name: "", email: "", message: "" });
    } catch {
      setError("Failed to send. Email me directly at s.zoyahasan@gmail.com");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" ref={ref} className={styles.contactSection}>
      <div className={`${styles.sectionDivider} ${styles.contactDivider}`} />
      <div className={styles.contactHeader}>
        <div className={styles.contactHeading}>
          <div className={styles.contactHeadingLine} />
          <span className={styles.contactHeadingText}>Contact</span>
        </div>
        <h2 className={`${styles.contactTitle} ${visible ? styles.contactTitleVisible : styles.contactTitleHidden}`}>
          LET'S<br />
          <span className={styles.aboutTitleStroke}>BUILD</span><br />
          TOGETHER
        </h2>

        <div className={styles.contactGrid}>
          <div className={`${styles.contactLeft} ${visible ? styles.contactLeftVisible : styles.contactLeftHidden}`}>
            {sent ? (
              <div className={styles.contactSuccess}>
                <div className={styles.contactSuccessTitle}>MESSAGE SENT</div>
                <p className={styles.contactSuccessText}>I'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <div>
                {["name", "email", "message"].map((field) => (
                  <div key={field} className={styles.formGroup}>
                    <label className={styles.formLabel}>{field}</label>
                    {field === "message" ? (
                      <textarea 
                        rows={5} 
                        value={formState[field]}
                        onChange={e => setFormState(p => ({ ...p, [field]: e.target.value }))}
                        className={styles.formTextarea}
                        onFocus={e => e.target.style.borderBottomColor = "#00FFB2"}
                        onBlur={e => e.target.style.borderBottomColor = "#222"}
                      />
                    ) : (
                      <input 
                        type={field === "email" ? "email" : "text"} 
                        value={formState[field]}
                        onChange={e => setFormState(p => ({ ...p, [field]: e.target.value }))}
                        className={styles.formInput}
                        onFocus={e => e.target.style.borderBottomColor = "#00FFB2"}
                        onBlur={e => e.target.style.borderBottomColor = "#222"}
                      />
                    )}
                  </div>
                ))}
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className={styles.formSubmit}
                  onMouseEnter={e => { if (!loading) e.currentTarget.style.background = "#FFD600"; }}
                  onMouseLeave={e => { if (!loading) e.currentTarget.style.background = "#00FFB2"; }}>
                  {loading ? "SENDING..." : "Send Message →"}
                </button>
                {error && <p className={styles.formError}>{error}</p>}
              </div>
            )}
          </div>

          <div className={`${styles.contactRight} ${visible ? styles.contactRightVisible : styles.contactRightHidden}`}>
            <div className={styles.contactEmailBox}>
              <div className={styles.contactEmailLabel}>Email</div>
              <a href="mailto:s.zoyahasan@gmail.com" className={styles.contactEmail}>s.zoyahasan@gmail.com</a>
            </div>
            <div className={styles.contactPhoneBox}>
              <div className={styles.contactEmailLabel}>Phone</div>
              <a href="tel:03462001485" className={styles.contactPhone}>03462001485</a>
            </div>
            <div className={styles.contactSocialsBox}>
              <div className={styles.contactSocialsLabel}>Socials</div>
              <div className={styles.contactSocialsList}>
                {links.map(link => (
                  <a 
                    key={link.label} 
                    href={link.url}
                    className={styles.contactSocialLink}
                    onMouseEnter={e => { e.currentTarget.style.color = "#fff"; }}
                    onMouseLeave={e => { e.currentTarget.style.color = "#555"; }}>
                    {link.label} <span>{link.icon}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className={styles.contactFooter}>
          <span className={styles.contactFooterText}>© {currentYear} ZOYA HASAN · ALL RIGHTS RESERVED</span>
        </div>
      </div>
    </section>
  );
}

function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  
  const handleNavClick = (link) => {
    setActive(link);
    setMobileOpen(false);
    document.getElementById(link.toLowerCase()).scrollIntoView({ behavior: "smooth" });
  };
  
  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.navbarScrolled : ""}`}>
      <div className={styles.navLogo}>
        ZH<span className={styles.navLogoDot}>.</span>
      </div>
      
      <button 
        className={`${styles.hamburger} ${mobileOpen ? styles.hamburgerActive : ""}`}
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
      
      <div className={`${styles.navLinks} ${mobileOpen ? styles.navLinksOpen : ""}`}>
        {NAV_LINKS.map(link => (
          <a 
            key={link} 
            href={`#${link.toLowerCase()}`}
            onClick={e => { e.preventDefault(); handleNavClick(link); }}
            className={`${styles.navLink} ${active === link ? styles.navLinkActive : ""}`}
            onMouseEnter={e => { if (active !== link) e.target.style.color = "#fff"; }}
            onMouseLeave={e => { if (active !== link) e.target.style.color = "#555"; }}>
            {link}
          </a>
        ))}
        <a
          className={styles.navHireBtn}
          href={`tel:03462001485`}
          onClick={() => setMobileOpen(false)}
          onMouseEnter={e => { e.currentTarget.style.background = "#FFD600"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "#00FFB2"; }}
        >
          Contact
        </a>
      </div>
    </nav>
  );
}

export default function Portfolio() {
  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet" />
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { cursor: default; }
        html { scroll-behavior: smooth; }
        ::selection { background: #00FFB233; color: #00FFB2; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #000; }
        ::-webkit-scrollbar-thumb { background: #00FFB244; }
        ::-webkit-scrollbar-thumb:hover { background: #00FFB2; }
        input, textarea { font-family: 'Space Mono', monospace !important; }
        @media (hover: hover) and (pointer: fine) {
          body { cursor: none !important; }
          a { cursor: none !important; }
          button { cursor: none !important; }
        }
      `}</style>
      <div className={styles.mainWrapper}>
        <Cursor />
        <FloatingGrid />
        <ScanLines />
        <NavBar />
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </div>
    </>
  );
}
