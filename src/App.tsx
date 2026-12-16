import { useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import { Float, MeshDistortMaterial, OrbitControls, Sphere, Stars } from '@react-three/drei'
import { ArrowDown, ArrowUpRight, Github, Mail, Moon, Sun, Menu, X, Code2, Sparkles, Layers3, Globe2 } from 'lucide-react'

const projects = [
  { title: 'MOONIX MD', kind: 'WhatsApp automation', desc: 'A feature-rich WhatsApp assistant with useful tools, media workflows and group utilities.', tags: ['Node.js', 'JavaScript', 'Baileys'], initials: 'MX', tone: 'mint', href: 'https://github.com/boycoe7k/moonix-md' },
  { title: 'NETFY', kind: 'Web hosting platform', desc: 'A modern hosting concept focused on making deployment simpler for developers.', tags: ['Web', 'Cloud', 'Deployment'], initials: 'N', tone: 'blue', href: 'https://netfy.co.zw' },
  { title: 'MOVIE LAB', kind: 'Movie discovery app', desc: 'A movie discovery experience with search, categories and a dedicated watchlist.', tags: ['React', 'Android', 'API'], initials: 'ML', tone: 'violet', href: 'https://movie-lab.zone.id/' },
  { title: 'G-FETCH', kind: 'Developer utility', desc: 'A utility for exploring repositories and fetching GitHub project assets.', tags: ['JavaScript', 'GitHub', 'Tools'], initials: 'GF', tone: 'amber', href: 'https://github.com/boycoe7k/g-fetch' }
]

function Scene() {
  return <Canvas camera={{ position: [0, 0, 4.7], fov: 42 }} dpr={[1, 1.5]}>
    <ambientLight intensity={1.5} />
    <directionalLight position={[4, 5, 5]} intensity={2.8} />
    <pointLight position={[-4, -2, -3]} color="#74d8b3" intensity={2} />
    <Stars radius={35} depth={20} count={550} factor={2} fade speed={0.6} />
    <Float speed={1.5} rotationIntensity={0.65} floatIntensity={1.15}>
      <Sphere args={[1, 96, 96]} scale={1.2}>
        <MeshDistortMaterial color="#7bdcb9" roughness={0.16} metalness={0.2} distort={0.36} speed={2.1} />
      </Sphere>
    </Float>
    <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.65} />
  </Canvas>
}

function App() {
  const [dark, setDark] = useState(false)
  const [menu, setMenu] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const nav = ['About', 'Projects', 'Stack', 'Contact']
  const close = () => setMenu(false)

  return <main className={dark ? 'app dark' : 'app'}>
    <motion.div className="progress" style={{ width: progress }} />
    <header className="header">
      <a className="brand" href="#home" onClick={close}><span className="brand-icon">B.</span> BOYCOE<span className="green">.</span></a>
      <nav className={menu ? 'nav open' : 'nav'}>{nav.map(n => <a key={n} href={'#' + n.toLowerCase()} onClick={close}>{n}</a>)}</nav>
      <div className="header-actions">
        <button className="round-btn" onClick={() => setDark(!dark)} aria-label="Toggle theme">{dark ? <Sun size={17}/> : <Moon size={17}/>}</button>
        <a className="talk-btn" href="#contact">Let's talk <ArrowUpRight size={15}/></a>
        <button className="round-btn mobile-menu" onClick={() => setMenu(!menu)} aria-label="Toggle navigation">{menu ? <X/> : <Menu/>}</button>
      </div>
    </header>

    <section className="hero wrap" id="home">
      <div className="hero-copy">
        <motion.div className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}><i/> AVAILABLE FOR COOL IDEAS <span className="eyebrow-rule"/></motion.div>
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .1 }}>Building ideas.<br/><span className="gradient">Engineering</span><br/>possibilities<span className="green">.</span></motion.h1>
        <motion.p className="intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .45 }}>I'm <b>Boycoe</b> — AKA <b>Boycoe × Prime</b>. Developer, builder and curious mind turning ideas into digital experiences.</motion.p>
        <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .6 }}>
          <a className="btn primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
          <a className="btn secondary" href="#contact">Get in touch <Mail size={16}/></a>
        </motion.div>
        <div className="social-row"><a href="https://github.com/boycoe7k" target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a><span>·</span><span>Zimbabwe 🇿🇼</span></div>
      </div>
      <motion.div className="visual" initial={{ opacity: 0, scale: .82 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .9, delay: .2 }}>
        <div className="visual-glow"/><div className="scene"><Scene/></div>
        <motion.div className="float-chip chip-one" animate={{ y: [0, -9, 0] }} transition={{ duration: 4, repeat: Infinity }}><Code2 size={17}/> Building with code</motion.div>
        <motion.div className="float-chip chip-two" animate={{ y: [0, 8, 0] }} transition={{ duration: 5, repeat: Infinity }}><Sparkles size={17}/> Always creating</motion.div>
        <div className="scene-caption"><span>01 / CREATIVE MODE</span><span>● LIVE OBJECT</span></div>
      </motion.div>
      <a className="scroll" href="#about"><ArrowDown size={15}/> SCROLL TO EXPLORE</a><span className="hero-date">PORTFOLIO / 2026</span>
    </section>

    <section className="about wrap section" id="about">
      <div className="label"><span>01</span> / A LITTLE ABOUT ME</div>
      <div className="about-grid"><h2>Curiosity is my<br/><em>favourite tool.</em></h2><div className="about-copy"><p>I enjoy exploring how technology works and building things that make digital experiences better. From web platforms to automation tools, I like taking an idea from a rough concept to something people can actually use.</p><p>I'm always learning, experimenting and finding new ways to build.</p><div className="signature">BOYCOE <span>× PRIME</span></div></div></div>
      <div className="stats"><div><b>05<span>+</span></b><small>PROJECTS & EXPERIMENTS</small></div><div><b>∞</b><small>IDEAS TO EXPLORE</small></div><div><b>24/7</b><small>LEARNING MODE</small></div></div>
    </section>

    <section className="projects wrap section" id="projects">
      <div className="section-head"><div><div className="label"><span>02</span> / SELECTED WORK</div><h2>Things I've <span className="gradient">built.</span></h2></div><p>A few projects from my corner of the internet.<br/>More experiments are always in progress.</p></div>
      <div className="project-grid">{projects.map((p, i) => <motion.a className={'project ' + p.tone} href={p.href} target="_blank" rel="noreferrer" key={p.title} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: i * .08 }} whileHover={{ y: -7 }}>
        <div className="project-top"><span>0{i+1} / PROJECT</span><ArrowUpRight size={18}/></div>
        <div className="project-art"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><strong>{p.initials}</strong></div>
        <div className="project-copy"><small>{p.kind}</small><h3>{p.title}</h3><p>{p.desc}</p><div className="tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div></div>
      </motion.a>)}</div>
    </section>

    <section className="stack wrap section" id="stack">
      <div className="label"><span>03</span> / MY TOOLKIT</div><div className="section-head"><h2>Tools of the <span className="gradient">trade.</span></h2><p>Technologies I use, learn and experiment with.</p></div>
      <div className="stack-grid">{[['01','JavaScript','The language of the web'],['02','TypeScript','Making code more confident'],['03','React','Building user interfaces'],['04','Node.js','Server-side JavaScript'],['05','C++','Exploring systems and logic'],['06','Git & GitHub','Version control & collaboration']].map(([n,t,d])=><div className="stack-item" key={t}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div><ArrowUpRight size={17}/></div>)}</div>
      <div className="stack-note"><Layers3 size={18}/> CURRENTLY LEARNING, ALWAYS EVOLVING</div>
    </section>

    <section className="contact wrap section" id="contact">
      <div className="contact-panel"><div className="contact-orb"><Globe2 size={34}/></div><div className="label"><span>04</span> / HAVE AN IDEA?</div><h2>Let's make<br/><span className="gradient">something happen.</span></h2><p>Have a project, collaboration or interesting idea? I'd be glad to hear about it.</p><a className="btn primary" href="mailto:hello@boycoe.dev">Say hello <ArrowUpRight size={17}/></a></div>
    </section>

    <footer className="footer wrap"><a className="brand" href="#home"><span className="brand-icon">B.</span> BOYCOE<span className="green">.</span></a><span>AKA BOYCOE × PRIME</span><span>© 2026 · BUILT WITH CURIOSITY</span><a href="https://github.com/boycoe7k" target="_blank" rel="noreferrer"><Github size={17}/></a></footer>
  </main>
}
export default App
