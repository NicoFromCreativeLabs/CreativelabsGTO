import { useEffect, useState, useRef, MouseEvent } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useMotionValue, useSpring } from 'motion/react';
import { ArrowUpRight, Download, Github, Instagram, Linkedin, Menu, X, Cpu, Palette, RefreshCw } from 'lucide-react';
import Lenis from 'lenis';
import { fetchBehanceProjects } from './services/behanceService';
import { Project } from './types';
import CreativelabsStudioPage from './components/CreativelabsStudioPage';

type ActivePage = 'home' | 'creativelabs-studio';

function resolveInitialPage(): ActivePage {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.toLowerCase();
  const path = window.location.pathname.toLowerCase();
  if (hash.includes('creativelabs-studio') || path.includes('creativelabs-studio')) {
    return 'creativelabs-studio';
  }
  return 'home';
}

const DEFAULT_TITLE = 'CreativeLabsGTO — 3D Modeling & Creative Tech';
const STUDIO_TITLE = 'CreativeLabs Studio — Free Local 3D AI Tool';
const DEFAULT_DESC =
  'Creative technology, 3D modeling, and WebGL by CreativeLabsGTO (Mexico & Paris). Explore 33+ works or download our free local 3D AI tool.';
const STUDIO_DESC =
  'Download CreativeLabs Studio free for Windows. Turn product photos into quad-retopologized 3D GLB/FBX assets locally on an 8 GB NVIDIA GPU.';

function HeroSection({ isMobile }: { isMobile: boolean }) {
  const targetRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: targetRef });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  const rotateX = useTransform(y, [-500, 500], [10, -10]);
  const rotateY = useTransform(x, [-500, 500], [-10, 10]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);

  const handleMouseMove = (e: MouseEvent) => {
    if (isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <header
      ref={targetRef}
      className="relative min-h-screen flex flex-col justify-center px-6 pt-20 overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        style={{
          opacity,
          scale,
          rotateX: isMobile ? 0 : rotateX,
          rotateY: isMobile ? 0 : rotateY,
          perspective: 1000,
        }}
        className="z-10 cursor-default"
      >
        <h1 className="text-[18vw] md:text-[15vw] leading-[0.8] font-display uppercase tracking-tighter mb-8 select-none">
          {['Creative', 'Technology', 'Design'].map((word, i) => (
            <motion.span
              key={word}
              className="block hover:text-neon-green transition-colors duration-300"
              whileHover={
                !isMobile
                  ? {
                      skewX: -15,
                      x: 20,
                      transition: { type: 'spring', stiffness: 300 },
                    }
                  : {}
              }
            >
              {word}
              {i < 2 && <br />}
            </motion.span>
          ))}
        </h1>
        <div className="flex flex-wrap gap-3 md:gap-4 items-center">
          <span className="px-4 py-2 border border-brutal-black rounded-full font-mono text-xs md:text-sm uppercase whitespace-nowrap">
            Mexico, Paris
          </span>
          <span className="px-4 py-2 bg-brutal-black text-white rounded-full font-mono text-xs md:text-sm uppercase whitespace-nowrap">
            Est. 2024
          </span>
          <div className="hidden sm:block h-px flex-1 bg-brutal-black min-w-[50px]" />
        </div>
      </motion.div>

      <div className="absolute right-0 bottom-20 w-1/3 h-1/3 border-l border-t border-brutal-black opacity-20 pointer-events-none" />
      <div className="absolute left-10 top-40 w-20 h-20 border border-brutal-black rotate-45 opacity-10 pointer-events-none" />
    </header>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>(resolveInitialPage);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState<string>('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const lenisRef = useRef<Lenis | null>(null);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const handleHashOrPop = () => {
      setActivePage(resolveInitialPage());
    };
    window.addEventListener('hashchange', handleHashOrPop);
    window.addEventListener('popstate', handleHashOrPop);
    return () => {
      window.removeEventListener('hashchange', handleHashOrPop);
      window.removeEventListener('popstate', handleHashOrPop);
    };
  }, []);

  useEffect(() => {
    const isStudio = activePage === 'creativelabs-studio';
    document.title = isStudio ? STUDIO_TITLE : DEFAULT_TITLE;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', isStudio ? STUDIO_DESC : DEFAULT_DESC);
    }
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute(
        'href',
        isStudio ? 'https://creativelabsgto.com/creativelabs-studio/' : 'https://creativelabsgto.com/'
      );
    }
  }, [activePage]);

  const scrollToTopImmediate = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  };

  const navigateToStudio = () => {
    setIsMenuOpen(false);
    setActivePage('creativelabs-studio');
    if (!window.location.pathname.includes('creativelabs-studio')) {
      history.pushState(null, '', '/creativelabs-studio/');
    }
    requestAnimationFrame(scrollToTopImmediate);
  };

  const navigateToHome = (sectionId?: string) => {
    setIsMenuOpen(false);
    setActivePage('home');
    if (sectionId) {
      if (window.location.pathname.includes('creativelabs-studio')) {
        history.pushState(null, '', `/#${sectionId}`);
      } else {
        window.location.hash = `#${sectionId}`;
      }
      requestAnimationFrame(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(el);
          } else {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }
      });
    } else {
      if (window.location.pathname !== '/' || window.location.hash) {
        history.pushState(null, '', '/');
      }
      requestAnimationFrame(scrollToTopImmediate);
    }
  };

  const loadProjects = async (refresh = false) => {
    if (refresh) setIsSyncing(true);
    try {
      const data = await fetchBehanceProjects(refresh);
      setProjects(data);
      setLastSyncTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    } catch (error) {
      console.error("Failed to load projects:", error);
    } finally {
      setLoading(false);
      if (refresh) setIsSyncing(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleSync = () => {
    loadProjects(true);
  };

  const allTags: string[] = Array.from(new Set(projects.flatMap(p => p.tags) as string[]))
    .filter(tag => projects.filter(p => p.tags?.includes(tag)).length > 1)
    .sort();

  const filteredProjects = selectedTags.length === 0 
    ? projects 
    : projects.filter(p => selectedTags.some(tag => p.tags?.includes(tag)));

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag) 
        : [...prev, tag]
    );
  };

  return (
    <div className="min-h-screen bg-gallery-white text-brutal-black selection:bg-neon-green selection:text-brutal-black overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-gallery-white/95 backdrop-blur-md border-b border-brutal-black px-6 py-4 flex justify-between items-center gap-8 text-brutal-black">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            navigateToHome();
          }}
          className="text-xl md:text-2xl font-display uppercase tracking-tighter whitespace-nowrap shrink-0 hover:text-neon-green transition-colors"
        >
          CreativeLabsGTO
        </a>

        <div className="hidden md:flex items-center gap-6 font-mono text-xs uppercase tracking-wider">
          <button
            type="button"
            onClick={navigateToStudio}
            className={`whitespace-nowrap shrink-0 hover:underline underline-offset-4 cursor-pointer transition-colors ${
              activePage === 'creativelabs-studio' ? 'text-neon-green font-bold underline' : 'hover:text-neon-green'
            }`}
          >
            Studio 3D App
          </button>
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              navigateToHome('projects');
            }}
            className="whitespace-nowrap shrink-0 hover:underline underline-offset-4 hover:text-neon-green transition-colors"
          >
            Projects
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              navigateToHome('about');
            }}
            className="whitespace-nowrap shrink-0 hover:underline underline-offset-4 hover:text-neon-green transition-colors"
          >
            About
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              navigateToHome('contact');
            }}
            className="whitespace-nowrap shrink-0 hover:underline underline-offset-4 hover:text-neon-green transition-colors"
          >
            Contact
          </a>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {activePage === 'creativelabs-studio' ? (
            <a
              href="https://github.com/NicoFromCreativeLabs/CreativelabsStudio/archive/refs/heads/main.zip"
              download
              className="hidden sm:inline-flex items-center gap-2 bg-neon-green text-white px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider border border-brutal-black hover:bg-brutal-black transition-colors whitespace-nowrap shrink-0"
            >
              <Download size={14} />
              <span>Download Free</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={navigateToStudio}
              className="hidden sm:inline-flex items-center gap-2 bg-brutal-black text-white px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider hover:bg-neon-green transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download size={14} />
              <span>Free 3D Tool</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden text-brutal-black hover:text-neon-green transition-colors p-1 cursor-pointer"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Fullscreen Menu (Mobile) */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-brutal-black z-40 flex flex-col p-6 pt-24"
          >
            <div className="flex-1 flex flex-col items-center justify-center space-y-6">
              <motion.button
                type="button"
                onClick={navigateToStudio}
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="text-4xl sm:text-5xl font-display text-neon-green hover:text-white transition-all uppercase tracking-tighter text-center cursor-pointer"
              >
                Studio 3D App (Free)
              </motion.button>
              {['Projects', 'About', 'Contact'].map((item, i) => (
                <motion.a 
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToHome(item.toLowerCase());
                  }}
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: (i + 1) * 0.08 }}
                  className="text-5xl font-display text-white hover:text-neon-green transition-all hover:skew-x-12 uppercase tracking-tighter"
                >
                  {item}
                </motion.a>
              ))}
            </div>
            
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="border-t border-white/10 pt-8 pb-12 flex flex-col items-center space-y-4"
            >
              <p className="font-mono text-[10px] text-white/40 uppercase tracking-[0.2em]">Socials</p>
              <div className="flex gap-8">
                <a href="https://www.instagram.com/creativelabsgto/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-neon-green">Instagram</a>
                <a href="https://github.com/NicoFromCreativeLabs" target="_blank" rel="noopener noreferrer" className="text-white hover:text-neon-green">Github</a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {activePage === 'creativelabs-studio' ? (
        <CreativelabsStudioPage onBackHome={() => navigateToHome()} />
      ) : (
        <>

      {/* Hero Section */}
      <HeroSection isMobile={isMobile} />

      {/* Marquee */}
      <div className="bg-brutal-black text-neon-green py-6 overflow-hidden border-y border-brutal-black">
        <div className="marquee-track whitespace-nowrap">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="text-4xl font-display uppercase mx-8">
              • Innovation • Design • Technology • Code • Strategy • Art •
            </span>
          ))}
        </div>
      </div>

      {/* Featured Free Software Callout */}
      <section className="border-b border-brutal-black bg-gallery-white px-6 py-8 md:py-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-neon-green font-bold mb-1">
              Open-Source Desktop Tool · 100% Free Download
            </p>
            <h2 className="text-2xl md:text-4xl font-display uppercase tracking-tight">
              CreativeLabs Studio — Local Image to 3D AI Modeling
            </h2>
            <p className="font-sans text-sm md:text-base text-brutal-black/75 mt-1 max-w-2xl">
              Generate textured, quad-retopologized GLB and FBX assets from product photos right on your 8 GB NVIDIA GPU. Zero cloud fees or credits.
            </p>
          </div>
          <button
            type="button"
            onClick={navigateToStudio}
            className="inline-flex items-center gap-3 bg-neon-green text-white px-6 py-4 font-mono text-xs md:text-sm font-bold uppercase tracking-wider border-2 border-brutal-black hover:bg-brutal-black transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download size={16} />
            <span>Explore & Download Free</span>
          </button>
        </div>
      </section>

      {/* Projects Grid */}
      <section id="projects" className="py-20 md:py-32 px-6">
        <div className="mb-12 md:mb-20 border-b border-brutal-black pb-12">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12">
            <div className="flex-1 w-full">
              <h2 className="text-[15vw] md:text-8xl font-display uppercase tracking-tighter leading-[0.85] mb-12">
                Selected<br />Works
              </h2>
              
              {/* Mobile Scrollable Tags */}
              <div className="relative -mx-6 px-6 overflow-x-auto no-scrollbar pb-4 lg:pb-0 lg:overflow-visible lg:mx-0 lg:px-0">
                <div className="flex flex-nowrap lg:flex-wrap gap-3 min-w-max lg:min-w-0 lg:max-w-4xl">
                  {allTags.map(tag => {
                    const isActive = selectedTags.includes(tag);
                    const count = projects.filter(p => p.tags?.includes(tag)).length;
                    return (
                      <button
                        key={tag}
                        onClick={() => toggleTag(tag)}
                        className={`group relative px-4 py-2.5 text-xs font-mono uppercase border-2 transition-all duration-300 flex items-center gap-3 active:scale-95 ${
                          isActive
                            ? 'bg-neon-green text-brutal-black border-brutal-black translate-x-1 -translate-y-1 shadow-[-4px_4px_0_0_#000]'
                            : 'bg-white text-brutal-black border-brutal-black'
                        }`}
                      >
                        <span>{tag}</span>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded-sm ${
                          isActive ? 'bg-brutal-black text-neon-green' : 'bg-brutal-black/10'
                        }`}>
                          {count}
                        </span>
                      </button>
                    );
                  })}
                  {selectedTags.length > 0 && (
                    <button
                      onClick={() => setSelectedTags([])}
                      className="px-4 py-2.5 text-xs font-mono uppercase border-2 border-dashed border-brutal-black active:bg-brutal-black active:text-white transition-all"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>
            </div>
            
            <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between w-full lg:w-auto gap-3 font-mono text-[10px] md:text-xs uppercase shrink-0">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                  <span className="opacity-60 tracking-widest">
                    {filteredProjects.length} / {projects.length} Projects
                  </span>
                </div>
                <button
                  onClick={handleSync}
                  disabled={isSyncing}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-brutal-black bg-white hover:bg-neon-green hover:text-brutal-black transition-all active:scale-95 disabled:opacity-50 tracking-wider text-[10px]"
                  title="Check and sync newest projects from live portfolio"
                >
                  <RefreshCw size={11} className={isSyncing ? "animate-spin" : "transition-transform"} />
                  <span>{isSyncing ? "Syncing" : "Sync"}</span>
                </button>
              </div>
              <div className="opacity-40 tracking-widest text-right flex items-center gap-1">
                <span>Source:</span>
                <a href="https://spitaliernicolas.myportfolio.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-neon-green">
                  Portfolio.v2
                </a>
                {lastSyncTime && <span className="opacity-70 text-[9px]">[{lastSyncTime}]</span>}
              </div>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-video bg-gray-200 mb-6" />
                <div className="h-8 bg-gray-200 w-3/4 mb-4" />
                <div className="h-4 bg-gray-200 w-1/2" />
              </div>
            ))}
          </div>
        ) : filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
            {filteredProjects.map((project, index) => {
              const isInternalStudio = project.id === 'creativelabs-studio';
              return (
              <motion.a
                key={project.id || index}
                layout
                href={isInternalStudio ? '/creativelabs-studio/' : project.url}
                target={isInternalStudio ? undefined : '_blank'}
                rel={isInternalStudio ? undefined : 'noopener noreferrer'}
                onClick={
                  isInternalStudio
                    ? (e) => {
                        e.preventDefault();
                        navigateToStudio();
                      }
                    : undefined
                }
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ delay: (index % 2) * 0.2 }}
                className="group block"
              >
                <div className="relative aspect-video overflow-hidden mb-8 border border-brutal-black">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title}
                    decoding="async"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-white p-2 rounded-full transform translate-x-12 -translate-y-12 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform">
                    <ArrowUpRight size={24} />
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-3xl font-display uppercase mb-2 group-hover:text-neon-green transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm opacity-60 font-mono max-w-md">
                      {project.description}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono uppercase opacity-40">
                      {project.date || "2024"}
                    </span>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags?.slice(0, 3).map(tag => (
                    <span key={tag} className="text-[10px] font-mono uppercase px-2 py-1 border border-brutal-black/20">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.a>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-32 border border-dashed border-brutal-black/20">
            <p className="font-mono text-sm opacity-50 uppercase mb-4">
              {selectedTags.length > 0 
                ? `No projects match the selected tags: ${selectedTags.join(', ')}`
                : "No projects found on the portfolio"}
            </p>
            {selectedTags.length > 0 ? (
              <button 
                onClick={() => setSelectedTags([])}
                className="text-xs font-mono uppercase bg-brutal-black text-white px-6 py-3 hover:bg-neon-green hover:text-brutal-black transition-colors"
              >
                Clear Filters
              </button>
            ) : (
              <button 
                onClick={async () => {
                  setLoading(true);
                  const data = await fetchBehanceProjects();
                  setProjects(data);
                  setLoading(false);
                }}
                className="text-xs font-mono uppercase bg-brutal-black text-white px-6 py-3 hover:bg-neon-green hover:text-brutal-black transition-colors"
              >
                Retry Sync
              </button>
            )}
          </div>
        )}
      </section>

      {/* About Section */}
      <section id="about" className="py-20 md:py-32 bg-brutal-black text-white px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20">
          <div>
            <h2 className="text-[15vw] md:text-8xl font-display uppercase tracking-tighter mb-8 md:mb-12">
              We Build<br />Digital<br />Artifacts
            </h2>
            <p className="text-xl md:text-2xl font-light leading-relaxed opacity-80 mb-12">
              CreativeLabsGTO is a boutique studio specializing in <span className="text-white font-medium">creative technology</span> and <span className="text-white font-medium">3D modeling</span>. 
              Based in Mexico and Paris, we blend engineering precision with artistic vision to create immersive digital experiences that push the boundaries of modern design.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
              <div className="p-6 md:p-8 border border-white/20 hover:border-neon-green transition-colors group">
                <Cpu className="mb-4 text-neon-green group-hover:scale-110 transition-transform" />
                <h4 className="font-display uppercase text-xl mb-2">Creative Technology</h4>
                <p className="text-sm opacity-60 font-mono">Next.js, Three.js, AI Integration, WebGL</p>
              </div>
              <div className="p-6 md:p-8 border border-white/20 hover:border-neon-green transition-colors group">
                <Palette className="mb-4 text-neon-green group-hover:scale-110 transition-transform" />
                <h4 className="font-display uppercase text-xl mb-2">Design</h4>
                <p className="text-sm opacity-60 font-mono">UI/UX, 3D Modeling, Brand Identity, Motion Design</p>
              </div>
            </div>
          </div>
          <div className="relative mt-12 lg:mt-0">
            <div className="lg:sticky lg:top-32">
              <div className="aspect-square sm:aspect-[4/5] bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                   {/* Grid pattern */}
                   <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
                </div>
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="w-48 h-48 md:w-64 md:h-64 border-2 border-neon-green border-dashed rounded-full flex items-center justify-center p-6 md:p-8"
                >
                  <div className="w-full h-full border-2 border-white rounded-full flex items-center justify-center">
                    <div className="w-4 h-4 bg-neon-green rounded-full shadow-[0_0_20px_#ff0000]" />
                  </div>
                </motion.div>
                <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 font-mono text-[10px] uppercase tracking-widest">
                  System Status: Active<br />
                  Location: Mexico / Paris
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      </>
      )}

      {/* Footer / Contact */}
      <footer id="contact" className="py-20 md:py-32 px-6 border-t border-brutal-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-20">
            <div className="w-full md:w-auto">
              <h2 className="text-[15vw] md:text-8xl font-display uppercase tracking-tighter mb-8">Let's Talk</h2>
              <a href="mailto:hello@creativelabsgto.com" className="text-2xl sm:text-4xl font-display hover:text-neon-green transition-colors underline underline-offset-8 break-all">
                hello@creativelabsgto.com
              </a>
            </div>
            <div className="mt-12 md:mt-0 flex gap-4 md:gap-6">
              <a 
                href="https://www.instagram.com/creativelabsgto/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-4 border border-brutal-black hover:bg-brutal-black hover:text-white transition-all"
              >
                <Instagram size={24} />
              </a>
              <a 
                href="https://www.linkedin.com/company/creativelabsgto/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-4 border border-brutal-black hover:bg-brutal-black hover:text-white transition-all"
              >
                <Linkedin size={24} />
              </a>
              <a 
                href="https://github.com/NicoFromCreativeLabs" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-4 border border-brutal-black hover:bg-brutal-black hover:text-white transition-all"
              >
                <Github size={24} />
              </a>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-brutal-black/10 font-mono text-xs uppercase opacity-40">
            <p>© 2024–2026 CreativeLabsGTO. All Rights Reserved.</p>
            <div className="flex gap-8 mt-4 md:mt-0">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
              <span>Mexico, Paris</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
