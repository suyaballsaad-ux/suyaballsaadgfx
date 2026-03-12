/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Palette, 
  Cpu, 
  ChevronRight,
  Menu,
  X,
  ArrowRight,
  MessageCircle,
  Twitter,
  Star,
  CheckCircle2,
  Sparkles,
  Volume2,
  VolumeX,
  Music,
  Pause,
  Play
} from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type LeafType = 'normal' | 'creeper' | 'thick';

const BackgroundMusic = ({ autoStart }: { autoStart: boolean }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.3); // Default 30%
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [showControls, setShowControls] = useState(false);

  useEffect(() => {
    if (autoStart && !isPlaying && audioRef.current) {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(err => console.log("Autoplay blocked:", err));
    }
  }, [autoStart]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(err => console.log("Autoplay blocked:", err));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[1002] flex items-center gap-3">
      <audio
        ref={audioRef}
        src="https://cdn.pixabay.com/audio/2022/05/27/audio_180873748b.mp3"
        loop
      />
      
      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.8 }}
            className="glass-card p-3 flex items-center gap-4 border-white/10"
          >
            <div className="flex flex-col gap-1 min-w-[100px]">
              <div className="flex justify-between text-[10px] font-mono uppercase tracking-widest text-white/40">
                <span>Volume</span>
                <span>{Math.round(volume * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={(e) => {
                  setVolume(parseFloat(e.target.value));
                  setIsMuted(false);
                }}
                className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-[var(--theme-primary)]"
              />
            </div>
            
            <button
              onClick={toggleMute}
              className="p-2 hover:bg-white/5 rounded-lg transition-colors text-white/60 hover:text-white"
            >
              {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => {
          if (!isPlaying) togglePlay();
          setShowControls(!showControls);
        }}
        className={cn(
          "w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 border glass-card",
          isPlaying ? "border-[var(--theme-primary)] shadow-[0_0_20px_rgba(var(--theme-primary-rgb),0.3)]" : "border-white/10"
        )}
        style={{ 
          backgroundColor: isPlaying ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.05)',
          color: isPlaying ? 'var(--theme-primary)' : 'white'
        }}
      >
        {isPlaying ? (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          >
            <Music className="w-5 h-5" />
          </motion.div>
        ) : (
          <Play className="w-5 h-5 ml-1" />
        )}
      </button>
    </div>
  );
};

const FallingLeaves = ({ color, type = 'normal' }: { color: string, type?: LeafType }) => {
  const leaves = Array.from({ length: 30 });
  
  const getLeafShape = (type: LeafType) => {
    switch (type) {
      case 'creeper':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full fill-current">
            <path d="M12,2C12,2 10,6 6,8C2,10 2,14 6,16C10,18 12,22 12,22C12,22 14,18 18,16C22,14 22,10 18,8C14,6 12,2 12,2Z" />
            <path d="M12,2L12,22" stroke="black" strokeOpacity="0.1" strokeWidth="0.5" />
          </svg>
        );
      case 'thick':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full fill-current">
            <path d="M12,2C12,2 6,4 4,12C2,20 12,22 12,22C12,22 22,20 20,12C18,4 12,2 12,2Z" />
            <path d="M12,2L12,22" stroke="black" strokeOpacity="0.1" strokeWidth="1" />
          </svg>
        );
      default:
        return (
          <div 
            className="w-full h-full rounded-tl-[100%] rounded-br-[100%] relative shadow-lg overflow-hidden"
            style={{ 
              backgroundColor: 'currentColor',
              transform: 'rotate(45deg)',
            }}
          >
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-black/20 -translate-y-1/2" />
            <div className="absolute top-0 left-1/2 w-[1px] h-full bg-black/10 -translate-x-1/2 rotate-45" />
          </div>
        );
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-[1000] overflow-hidden">
      {leaves.map((_, i) => {
        const delay = Math.random() * 15;
        const duration = Math.random() * 8 + 7;
        const startLeft = Math.random() * 100;
        const sway = Math.random() * 20 - 10;
        
        return (
          <motion.div
            key={i}
            initial={{ 
              top: -50, 
              left: `${startLeft}%`, 
              rotate: Math.random() * 360,
              scale: Math.random() * 0.4 + 0.6,
              opacity: 0
            }}
            animate={{ 
              top: '110vh', 
              rotate: [0, 90, 180, 270, 360],
              left: [`${startLeft}%`, `${startLeft + sway}%`, `${startLeft - sway}%`, `${startLeft}%`],
              opacity: [0, 0.8, 0.8, 0]
            }}
            transition={{ 
              duration: duration, 
              repeat: Infinity, 
              ease: "linear",
              delay: delay
            }}
            className="absolute w-6 h-6"
            style={{ color }}
          >
            <div 
              className="w-full h-full"
              style={{ 
                filter: `brightness(1.1) contrast(1.1) drop-shadow(0 0 5px ${color}40)`
              }}
            >
              {getLeafShape(type)}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

const RubiksCube = ({ color }: { color: string }) => {
  const meshRef = React.useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.008;
      meshRef.current.rotation.z += 0.003;
    }
  });

  const cubes = [];
  const stickerSize = 0.85;
  const gap = 0.05;

  for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
      for (let z = -1; z <= 1; z++) {
        // Determine which faces should be colored (only outer faces)
        const isOuterXPos = x === 1;
        const isOuterXNeg = x === -1;
        const isOuterYPos = y === 1;
        const isOuterYNeg = y === -1;
        const isOuterZPos = z === 1;
        const isOuterZNeg = z === -1;

        cubes.push(
          <group key={`${x}-${y}-${z}`} position={[x * (1 + gap), y * (1 + gap), z * (1 + gap)]}>
            {/* The main black body of the sub-cube */}
            <RoundedBox args={[1, 1, 1]} radius={0.05} smoothness={4}>
              <meshStandardMaterial color="#050505" roughness={0.1} metalness={0.8} />
            </RoundedBox>
            
            {/* Stickers on each face */}
            {/* Right Face */}
            {isOuterXPos && (
              <mesh position={[0.51, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
                <planeGeometry args={[stickerSize, stickerSize]} />
                <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} roughness={0.2} />
              </mesh>
            )}
            {/* Left Face */}
            {isOuterXNeg && (
              <mesh position={[-0.51, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
                <planeGeometry args={[stickerSize, stickerSize]} />
                <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} roughness={0.2} />
              </mesh>
            )}
            {/* Top Face */}
            {isOuterYPos && (
              <mesh position={[0, 0.51, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[stickerSize, stickerSize]} />
                <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} roughness={0.2} />
              </mesh>
            )}
            {/* Bottom Face */}
            {isOuterYNeg && (
              <mesh position={[0, -0.51, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <planeGeometry args={[stickerSize, stickerSize]} />
                <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} roughness={0.2} />
              </mesh>
            )}
            {/* Front Face */}
            {isOuterZPos && (
              <mesh position={[0, 0, 0.51]}>
                <planeGeometry args={[stickerSize, stickerSize]} />
                <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} roughness={0.2} />
              </mesh>
            )}
            {/* Back Face */}
            {isOuterZNeg && (
              <mesh position={[0, 0, -0.51]} rotation={[0, Math.PI, 0]}>
                <planeGeometry args={[stickerSize, stickerSize]} />
                <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} roughness={0.2} />
              </mesh>
            )}
          </group>
        );
      }
    }
  }

  return (
    <group ref={meshRef}>
      {cubes}
    </group>
  );
};

const CustomCursor = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isClickable = target.closest('button, a, input, textarea, [role="button"]');
      setIsHovering(!!isClickable);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 w-6 h-6 rounded-full pointer-events-none z-[9999] hidden md:block"
      animate={{
        x: mousePos.x - 12,
        y: mousePos.y - 12,
        scale: isHovering ? 2.5 : 1,
        backgroundColor: isHovering ? 'transparent' : 'var(--theme-primary)',
        border: isHovering ? '1px solid var(--theme-primary)' : '0px solid transparent',
      }}
      transition={{
        type: 'spring',
        damping: 20,
        stiffness: 250,
        mass: 0.5,
        backgroundColor: { duration: 0.2 },
        scale: { duration: 0.2 }
      }}
    >
      {isHovering && (
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute inset-0 rounded-full bg-[var(--theme-primary)] opacity-20"
        />
      )}
      <div 
        className="absolute inset-0 rounded-full blur-sm opacity-50"
        style={{ backgroundColor: 'var(--theme-primary)' }}
      />
    </motion.div>
  );
};

const Navbar = ({ currentTheme, onThemeChange }: { currentTheme: ThemeKey, onThemeChange: (theme: ThemeKey) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4",
        isScrolled ? "bg-onyx/80 backdrop-blur-md border-b border-white/10" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-display font-bold tracking-tighter uppercase"
        >
          suyaballsaad<span style={{ color: 'var(--theme-primary)' }}>.</span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {/* Theme Switcher in Nav */}
          <div className="flex items-center gap-2 mr-4 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)] relative group">
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[8px] font-mono uppercase tracking-widest text-white/20 opacity-0 group-hover:opacity-100 transition-opacity">
              System Core
            </div>
            {(Object.keys(THEMES) as ThemeKey[]).map((t) => (
              <button
                key={t}
                onClick={() => onThemeChange(t)}
                className={cn(
                  "w-4 h-4 rounded-full transition-all duration-300 hover:scale-125",
                  currentTheme === t ? "ring-2 ring-white ring-offset-2 ring-offset-onyx" : "opacity-40 hover:opacity-100"
                )}
                style={{ backgroundColor: THEMES[t].primary }}
                title={t.charAt(0).toUpperCase() + t.slice(1)}
              />
            ))}
          </div>

          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-medium text-white/70 hover:text-white transition-colors"
            >
              {link.name}
            </motion.a>
          ))}
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-5 py-2 rounded-full text-white text-sm font-semibold transition-all shadow-lg"
            style={{ 
              backgroundColor: 'var(--theme-primary)',
              boxShadow: '0 10px 15px -3px var(--theme-glow-shadow)'
            }}
          >
            Hire Me
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <div className="flex items-center gap-2 px-2 py-1 rounded-full bg-white/5 border border-white/10">
            {(Object.keys(THEMES) as ThemeKey[]).map((t) => (
              <button
                key={t}
                onClick={() => onThemeChange(t)}
                className={cn(
                  "w-3 h-3 rounded-full transition-all duration-300",
                  currentTheme === t ? "ring-1 ring-white ring-offset-1 ring-offset-onyx" : "opacity-40"
                )}
                style={{ backgroundColor: THEMES[t].primary }}
              />
            ))}
          </div>
          <button 
            className="text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-onyx border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col gap-4 p-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-white/70 hover:text-white"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ currentTheme }: { currentTheme: ThemeKey }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Glows */}
      <div 
        className="absolute top-1/4 -left-20 w-96 h-96 rounded-full blur-[120px] animate-pulse" 
        style={{ backgroundColor: 'var(--theme-glow)' }}
      />
      <div 
        className="absolute bottom-1/4 -right-20 w-96 h-96 rounded-full blur-[120px] animate-pulse delay-700 opacity-50" 
        style={{ backgroundColor: 'var(--theme-glow)' }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid md:grid-cols-2 items-center gap-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-left"
        >
          <span 
            className="inline-block px-4 py-1.5 rounded-full border text-xs font-bold tracking-widest uppercase mb-6"
            style={{ 
              backgroundColor: 'var(--theme-glass)',
              borderColor: 'var(--theme-border)',
              color: 'var(--theme-primary)'
            }}
          >
            Available for Projects
          </span>
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-8 leading-[1.1]">
            Crafting Digital <br />
            <span className="text-gradient">Experiences</span>
          </h1>
          <p className="max-w-xl text-lg text-white/60 mb-10 leading-relaxed">
            A specialized developer focused on high-performance web applications 
            with a premium aesthetic and seamless user interactions.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button 
              className="group px-8 py-4 rounded-full bg-white text-onyx font-bold flex items-center gap-2 transition-all"
              style={{ 
                '--hover-bg': 'var(--theme-glass)'
              } as any}
            >
              View My Work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 rounded-full border border-white/10 hover:bg-white/5 font-bold transition-all">
              Get in Touch
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="h-[400px] md:h-[600px] relative"
        >
          <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} />
            <Float speed={2} rotationIntensity={1} floatIntensity={1}>
              <RubiksCube color={THEMES[currentTheme].primary} />
            </Float>
            <OrbitControls enableZoom={false} makeDefault />
          </Canvas>
          
          {/* Decorative Ring */}
          <div 
            className="absolute inset-0 rounded-full border border-white/5 pointer-events-none scale-110 animate-[spin_20s_linear_infinite]"
            style={{ borderColor: 'var(--theme-border)' }}
          />
        </motion.div>
      </div>
    </section>
  );
};

const ProjectCard = ({ title, image, delay }: { title: string, image: string, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="group relative overflow-hidden w-full border border-white/5 hover:border-[var(--theme-primary)]/40 transition-all duration-700 rounded-lg shadow-2xl"
  >
    <div className="aspect-video overflow-hidden relative">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      
      {/* CRT Scanline Effect - Kept for technical aesthetic */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
    </div>
  </motion.div>
);

const MarqueeRow = ({ items, direction = 'left', speed = 40 }: { items: any[], direction?: 'left' | 'right', speed?: number }) => {
  return (
    <div className="flex overflow-hidden py-2 -mx-6">
      <motion.div
        animate={{
          x: direction === 'left' ? ['0%', '-30%', '0%'] : ['-30%', '0%', '-30%'],
        }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="flex gap-4 px-6 whitespace-nowrap"
      >
        {/* Multiple sets for seamless loop */}
        {items.map((p, i) => (
          <div key={i} className="w-[280px] md:w-[450px] flex-shrink-0">
            <ProjectCard 
              title={p.title}
              image={p.image}
              delay={0}
            />
          </div>
        ))}
        {/* Duplicate items to fill space if needed */}
        {items.map((p, i) => (
          <div key={`dup-${i}`} className="w-[280px] md:w-[450px] flex-shrink-0">
            <ProjectCard 
              title={p.title}
              image={p.image}
              delay={0}
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const Projects = () => {
  const projects = [
    { title: "Valorant YouTube Thumbnail", category: "Gaming / Design", image: "https://i.ibb.co.com/RkDSjWyg/gamig.jpg" },
    { title: "Farmar Agriculture UI", category: "Agriculture / UI Design", image: "https://i.ibb.co.com/d0tx6ccm/farmar.jpg" },
    { title: "Valorant YouTube Thumbnail Photo", category: "Branding / Visuals", image: "https://i.ibb.co.com/zW0STL7F/universal-upscale-0-e72c030d-f340-445b-8140-389511eab18b-0-X-Design.jpg" },
    { title: "Premium Gaming Visuals", category: "Gaming / Design", image: "https://i.ibb.co.com/kg83VLz6/Xa-U3-Tr-We6hw-HD.jpg" },
    { title: "Batman Design", category: "Visual / Design", image: "https://i.ibb.co.com/QvzzpZWT/bat-man.jpg" },
    { title: "Valorant X Design", category: "Gaming / Branding", image: "https://i.ibb.co.com/Xfh6TSpb/valo-X-Design.jpg" },
    { title: "Batman Dark Knight", category: "Visual / Design", image: "https://i.ibb.co.com/QvzzpZWT/bat-man.jpg" },
    { title: "Upscaled Visuals", category: "Visual / AI", image: "https://i.ibb.co.com/BHJRvsRb/Universal-Upscaler-2c19de9d-3a83-4f02-a078-4c80831dbd50.jpg" },
  ];

  return (
    <section id="projects" className="py-12 px-6 bg-onyx overflow-hidden">
      <div className="space-y-12">
        <MarqueeRow items={projects.slice(0, 4)} direction="left" speed={45} />
        <MarqueeRow items={projects.slice(4, 8)} direction="right" speed={55} />
        <MarqueeRow items={[...projects].sort(() => Math.random() - 0.5)} direction="left" speed={50} />
      </div>
    </section>
  );
};

const Reviews = () => {
  const reviews = [
    {
      name: "GamingWithAlex",
      role: "YouTube Creator",
      content: "The Valorant thumbnails are absolutely insane! The quality is top-notch and my CTR has skyrocketed since I started using these designs.",
      rating: 5,
      avatar: "https://i.pravatar.cc/150?u=alex"
    },
    {
      name: "TechUnboxed",
      role: "Tech Reviewer",
      content: "Very professional work. The thumbnails are clean, vibrant, and perfectly capture the essence of my videos. Highly recommended!",
      rating: 5,
      avatar: "https://i.pravatar.cc/150?u=tech"
    },
    {
      name: "VlogMaster",
      role: "Lifestyle Vlogger",
      content: "Great quality and fast delivery. The designs are very eye-catching. A solid 4-star experience, will definitely order again.",
      rating: 4,
      avatar: "https://i.pravatar.cc/150?u=vlog"
    },
    {
      name: "ProGamerTV",
      role: "Esports Athlete",
      content: "The best thumbnail designer I've worked with. The attention to detail in the gaming visuals is incredible. 5 stars all the way!",
      rating: 5,
      avatar: "https://i.pravatar.cc/150?u=pro"
    }
  ];

  return (
    <section id="reviews" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold mb-4">Client Feedback</h2>
          <p className="text-white/60">What creators are saying about my work.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 flex flex-col h-full"
            >
              <div className="flex items-center gap-4 mb-4">
                <img 
                  src={review.avatar} 
                  alt={review.name} 
                  className="w-12 h-12 rounded-full border border-white/10"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-sm">{review.name}</h4>
                  <p className="text-xs text-white/40">{review.role}</p>
                </div>
              </div>
              
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star 
                    key={idx} 
                    className={cn(
                      "w-3 h-3",
                      idx < review.rating ? "fill-[var(--theme-primary)] text-[var(--theme-primary)]" : "text-white/10"
                    )} 
                  />
                ))}
              </div>
              
              <p className="text-sm text-white/70 leading-relaxed italic">
                "{review.content}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const skillGroups = [
    { name: "Frontend", icon: <Palette className="w-6 h-6" />, skills: ["React", "Next.js", "Tailwind", "Motion"] },
    { name: "Backend", icon: <Cpu className="w-6 h-6" />, skills: ["Node.js", "PostgreSQL", "Redis", "GraphQL"] },
    { name: "Development", icon: <Code2 className="w-6 h-6" />, skills: ["TypeScript", "Docker", "AWS", "CI/CD"] },
  ];

  return (
    <section id="skills" className="py-24 px-6 relative overflow-hidden">
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[120px] opacity-20" 
        style={{ backgroundColor: 'var(--theme-primary)' }}
      />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold mb-4">Technical Arsenal</h2>
          <p className="text-white/60">Modern tools for modern problems.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 text-center"
            >
              <div 
                className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-6"
                style={{ 
                  backgroundColor: 'var(--theme-glass)',
                  color: 'var(--theme-primary)'
                }}
              >
                {group.icon}
              </div>
              <h3 className="text-xl font-bold mb-6">{group.name}</h3>
              <div className="flex flex-wrap justify-center gap-2">
                {group.skills.map(skill => (
                  <span key={skill} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-white/60">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const COUNTRY_CODES = [
  { code: '+880', country: 'Bangladesh' },
  { code: '+91', country: 'India' },
  { code: '+1', country: 'USA' },
  { code: '+44', country: 'UK' },
  { code: '+92', country: 'Pakistan' },
  { code: '+61', country: 'Australia' },
  { code: '+81', country: 'Japan' },
  { code: '+49', country: 'Germany' },
  { code: '+33', country: 'France' },
  { code: '+86', country: 'China' },
  { code: '+7', country: 'Russia' },
  { code: '+55', country: 'Brazil' },
  { code: '+27', country: 'South Africa' },
  { code: '+971', country: 'UAE' },
  { code: '+65', country: 'Singapore' },
  { code: '+60', country: 'Malaysia' },
  { code: '+62', country: 'Indonesia' },
  { code: '+66', country: 'Thailand' },
  { code: '+84', country: 'Vietnam' },
  { code: '+63', country: 'Philippines' },
  { code: '+82', country: 'South Korea' },
  { code: '+39', country: 'Italy' },
  { code: '+34', country: 'Spain' },
  { code: '+52', country: 'Mexico' },
  { code: '+966', country: 'Saudi Arabia' },
  { code: '+90', country: 'Turkey' },
];

const Contact = () => {
  const [selectedBudget, setSelectedBudget] = useState('3');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      
      const data = await response.json();
      
      if (data.success) {
        setIsSubmitted(true);
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-3xl mx-auto glass-card p-8 md:p-12 relative overflow-hidden min-h-[500px] flex flex-col justify-center">
        <div 
          className="absolute top-0 right-0 w-64 h-64 rounded-full blur-[80px] -mr-32 -mt-32 opacity-20" 
          style={{ backgroundColor: 'var(--theme-primary)' }}
        />
        
        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div 
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
              className="relative z-10"
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Let's Build Something</h2>
              <p className="text-white/60 mb-8">Currently open for freelance opportunities and full-time positions.</p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <input type="hidden" name="access_key" value="ccc8f79e-1076-48b2-b33d-bfaafc5b3675" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/60">Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none transition-colors"
                      style={{ caretColor: 'var(--theme-primary)' }}
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/60">Email</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none transition-colors"
                      style={{ caretColor: 'var(--theme-primary)' }}
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/60">Phone Number (Optional)</label>
                  <div className="flex gap-3">
                    <div className="relative">
                      <select 
                        name="country_code"
                        className="h-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none transition-colors text-white/70 text-sm appearance-none cursor-pointer hover:bg-white/10 min-w-[120px]"
                        style={{ caretColor: 'var(--theme-primary)' }}
                      >
                        {COUNTRY_CODES.map((c, idx) => (
                          <option key={idx} value={c.code} className="bg-onyx text-white">
                            {c.code} {c.country}
                          </option>
                        ))}
                      </select>
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-white/40">
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                    <input 
                      type="tel" 
                      name="phone"
                      className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none transition-colors"
                      style={{ caretColor: 'var(--theme-primary)' }}
                      placeholder="000-000-0000"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-medium text-white/60">Project Budget</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      { label: 'Standard', value: '3', amount: '$3' },
                      { label: 'Medium', value: '5', amount: '$5' },
                      { label: 'High', value: '10', amount: '$10' }
                    ].map((item) => (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => setSelectedBudget(item.value)}
                        className={cn(
                          "flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-300 group",
                          selectedBudget === item.value 
                            ? "bg-white/10 border-white/30 shadow-[0_0_20px_rgba(255,255,255,0.05)]" 
                            : "bg-white/5 border-white/10 hover:border-white/20"
                        )}
                        style={{ 
                          borderColor: selectedBudget === item.value ? 'var(--theme-primary)' : '',
                          backgroundColor: selectedBudget === item.value ? 'rgba(255, 255, 255, 0.08)' : ''
                        }}
                      >
                        <span className={cn(
                          "text-[10px] uppercase tracking-[0.2em] mb-1 transition-colors",
                          selectedBudget === item.value ? "text-white" : "text-white/40"
                        )}>{item.label}</span>
                        <span className="text-xl font-bold tracking-tight">{item.amount}</span>
                      </button>
                    ))}
                  </div>
                  <input type="hidden" name="budget" value={selectedBudget} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/60">Message</label>
                  <textarea 
                    name="message"
                    required
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none transition-colors resize-none"
                    style={{ caretColor: 'var(--theme-primary)' }}
                    placeholder="Tell me about your project..."
                  />
                </div>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl text-white font-bold transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  style={{ 
                    backgroundColor: 'var(--theme-primary)',
                    boxShadow: '0 10px 15px -3px var(--theme-glow-shadow)'
                  }}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative z-10 text-center py-12"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', damping: 12, stiffness: 200, delay: 0.2 }}
                className="w-24 h-24 rounded-full bg-[var(--theme-glass)] flex items-center justify-center mx-auto mb-8 relative"
              >
                <CheckCircle2 className="w-12 h-12 text-[var(--theme-primary)]" />
                <motion.div
                  animate={{ 
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 0, 0.5]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 rounded-full border-2 border-[var(--theme-primary)]"
                />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-4"
                >
                  <Sparkles className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-6 text-[var(--theme-primary)] opacity-40" />
                </motion.div>
              </motion.div>
              
              <h2 className="text-4xl font-display font-bold mb-4 tracking-tight">Thank You for Order!</h2>
              <p className="text-white/60 text-lg max-w-md mx-auto mb-10">
                Your request has been received. I'll get back to you within 24 hours to discuss the next steps.
              </p>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsSubmitted(false)}
                className="px-8 py-3 rounded-xl border border-white/10 hover:bg-white/5 transition-all text-sm font-medium"
              >
                Send another message
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-xl font-display font-bold tracking-tighter uppercase">
          suyaballsaad<span style={{ color: 'var(--theme-primary)' }}>.</span>
        </div>
        
        <div className="flex items-center gap-8">
          <a href="#" className="text-white/40 hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
          <a 
            href="https://x.com/SaadSuyab" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-white/40 hover:text-white transition-colors"
          >
            <Twitter className="w-5 h-5" />
          </a>
          <a 
            href="https://call.whatsapp.com/video/dkN3IIyJ10GHB9ej3IBtoC" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-white/40 hover:text-white transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
          </a>
        </div>
        
        <p className="text-white/40 text-sm">
          © {new Date().getFullYear()} suyaballsaad Portfolio. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

const THEMES = {
  green: {
    primary: '#10b981',
    glass: 'rgba(16, 185, 129, 0.1)',
    border: 'rgba(16, 185, 129, 0.2)',
    glow: 'rgba(16, 185, 129, 0.4)',
    glowShadow: 'rgba(16, 185, 129, 0.1)',
    accentClass: 'emerald'
  },
  red: {
    primary: '#ef4444',
    glass: 'rgba(239, 68, 68, 0.1)',
    border: 'rgba(239, 68, 68, 0.2)',
    glow: 'rgba(239, 68, 68, 0.4)',
    glowShadow: 'rgba(239, 68, 68, 0.1)',
    accentClass: 'red'
  },
  blue: {
    primary: '#3b82f6',
    glass: 'rgba(59, 130, 246, 0.1)',
    border: 'rgba(59, 130, 246, 0.2)',
    glow: 'rgba(59, 130, 246, 0.4)',
    glowShadow: 'rgba(59, 130, 246, 0.1)',
    accentClass: 'blue'
  },
  white: {
    primary: '#f8fafc',
    glass: 'rgba(248, 250, 252, 0.1)',
    border: 'rgba(248, 250, 252, 0.2)',
    glow: 'rgba(248, 250, 252, 0.4)',
    glowShadow: 'rgba(248, 250, 252, 0.1)',
    accentClass: 'slate'
  },
  black: {
    primary: '#18181b',
    glass: 'rgba(24, 24, 27, 0.1)',
    border: 'rgba(24, 24, 27, 0.2)',
    glow: 'rgba(24, 24, 27, 0.4)',
    glowShadow: 'rgba(24, 24, 27, 0.1)',
    accentClass: 'zinc'
  },
  yellow: {
    primary: '#eab308',
    glass: 'rgba(234, 179, 8, 0.1)',
    border: 'rgba(234, 179, 8, 0.2)',
    glow: 'rgba(234, 179, 8, 0.4)',
    glowShadow: 'rgba(234, 179, 8, 0.1)',
    accentClass: 'yellow'
  },
  purple: {
    primary: '#a855f7',
    glass: 'rgba(168, 85, 247, 0.1)',
    border: 'rgba(168, 85, 247, 0.2)',
    glow: 'rgba(168, 85, 247, 0.4)',
    glowShadow: 'rgba(168, 85, 247, 0.1)',
    accentClass: 'purple'
  }
};

type ThemeKey = keyof typeof THEMES;

interface IntroProps {
  onEnter: () => void;
  currentTheme: ThemeKey;
  onThemeChange: (theme: ThemeKey) => void;
}

const Intro: React.FC<IntroProps> = ({ onEnter, currentTheme, onThemeChange }) => {
  const [isZap, setIsZap] = useState(false);
  const [hasSelected, setHasSelected] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const [guidePos, setGuidePos] = useState({ x: 0, y: 0 });
  const themeContainerRef = React.useRef<HTMLDivElement>(null);

  // Voice prompt and simulated cursor logic
  useEffect(() => {
    let speechInterval: number;
    
    const speakPrompt = () => {
      const text = hasSelected 
        ? "Now click here to enter the portfolio" 
        : "Please select this color";
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1;
      utterance.pitch = 1;
      window.speechSynthesis.speak(utterance);
    };

    // Initial speak
    speakPrompt();
    
    // Repeat every 5 seconds
    speechInterval = window.setInterval(speakPrompt, 5000);

    return () => {
      window.clearInterval(speechInterval);
      window.speechSynthesis.cancel();
    };
  }, [hasSelected]);

  // Simulated cursor animation
  useEffect(() => {
    const animateGuide = async () => {
      if (!themeContainerRef.current) return;
      
      if (!hasSelected) {
        const buttons = themeContainerRef.current.querySelectorAll('button');
        if (buttons.length === 0) return;

        let currentIndex = 0;
        const interval = setInterval(() => {
          const btn = buttons[currentIndex];
          const rect = btn.getBoundingClientRect();
          setGuidePos({ 
            x: rect.left + rect.width / 2, 
            y: rect.top + rect.height / 2 
          });
          currentIndex = (currentIndex + 1) % buttons.length;
        }, 1500);
        return () => clearInterval(interval);
      } else {
        // Point to the laptop center
        const interval = setInterval(() => {
          setGuidePos({ 
            x: window.innerWidth / 2, 
            y: window.innerHeight / 2 + 100 
          });
        }, 1000);
        return () => clearInterval(interval);
      }
    };

    animateGuide();
  }, [hasSelected]);

  const handleThemeClick = (t: ThemeKey) => {
    onThemeChange(t);
    setHasSelected(true);
    setShowWarning(false);
    window.speechSynthesis.cancel();
  };

  const handleEnter = () => {
    if (!hasSelected) {
      setShowWarning(true);
      const utterance = new SpeechSynthesisUtterance("You must select a color first");
      window.speechSynthesis.speak(utterance);
      return;
    }
    setIsZap(true);
    setTimeout(onEnter, 800);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ 
        opacity: 0,
        transition: { duration: 0.5, ease: "easeOut" }
      }}
      className="fixed inset-0 z-[100] bg-onyx flex flex-col items-center justify-center p-6 overflow-hidden will-change-transform"
    >
      {/* Simulated Guide Cursor */}
      <motion.div
        className="fixed w-8 h-8 pointer-events-none z-[120] flex flex-col items-center"
        animate={{ 
          x: guidePos.x - 16, 
          y: guidePos.y - 16,
          opacity: isZap ? 0 : 1
        }}
        transition={{ type: "spring", damping: 25, stiffness: 150 }}
      >
        <div className="w-4 h-4 bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.8)] animate-pulse" />
        <motion.div 
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1 }}
          className="mt-2 px-2 py-1 bg-white text-onyx text-[10px] font-bold rounded whitespace-nowrap uppercase tracking-tighter"
        >
          {hasSelected ? "Click to Enter" : "Select Color"}
        </motion.div>
      </motion.div>

      {/* Theme Selection */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 flex flex-col items-center gap-4 relative z-10"
      >
        <span className={cn(
          "text-xs font-mono uppercase tracking-[0.3em] transition-colors duration-300",
          showWarning ? "text-red-500 animate-bounce" : "text-white/40"
        )}>
          {showWarning ? "Selection Required!" : "Select System Theme"}
        </span>
        <div ref={themeContainerRef} className="flex gap-4">
          {(Object.keys(THEMES) as ThemeKey[]).map((t) => (
            <button
              key={t}
              onClick={() => handleThemeClick(t)}
              className={cn(
                "w-10 h-10 rounded-full border-2 transition-all duration-300 relative",
                currentTheme === t && hasSelected ? "scale-125 border-white" : "border-transparent opacity-50 hover:opacity-100",
                !hasSelected && "animate-pulse"
              )}
              style={{ backgroundColor: THEMES[t].primary }}
              title={t.charAt(0).toUpperCase() + t.slice(1)}
            >
              {currentTheme === t && hasSelected && (
                <motion.div 
                  layoutId="activeTheme"
                  className="absolute -inset-2 rounded-full border border-white/30"
                />
              )}
            </button>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ scale: 0.8, y: 50, opacity: 0 }}
        animate={isZap ? { 
          scale: 4, 
          opacity: 0,
          y: 0,
          transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] }
        } : { 
          scale: 1, 
          y: 0, 
          opacity: 1 
        }}
        transition={{ 
          type: "spring",
          stiffness: 100,
          damping: 20,
          duration: 1 
        }}
        className="relative w-full max-w-4xl aspect-[16/10] group cursor-pointer will-change-transform"
        onClick={handleEnter}
      >
        {/* Laptop Body Mockup */}
        <div className="absolute inset-0 bg-zinc-800 rounded-[2rem] border-[12px] border-zinc-900 shadow-2xl overflow-hidden">
          {/* Screen Content */}
          <div className="absolute inset-0 bg-black flex flex-col items-center justify-center text-center p-8">
            <motion.div
              animate={isZap ? { scale: 0.8, opacity: 0 } : { 
                scale: [1, 1.02, 1],
                opacity: [0.8, 1, 0.8]
              }}
              transition={{ 
                duration: 3,
                repeat: isZap ? 0 : Infinity,
                ease: "easeInOut"
              }}
            >
              <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4 tracking-tighter">
                Export View Explode <br />
                <span style={{ color: THEMES[currentTheme].primary }}>Click Here</span>
              </h2>
              <div className="flex items-center justify-center gap-2 text-white/40 text-sm font-mono uppercase tracking-widest">
                <div 
                  className="w-2 h-2 rounded-full animate-pulse" 
                  style={{ backgroundColor: THEMES[currentTheme].primary }}
                />
                System Ready
              </div>
            </motion.div>
          </div>
          
          {/* Screen Reflection */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none" />
        </div>

        {/* Laptop Base/Hinge */}
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[110%] h-6 bg-zinc-900 rounded-b-xl shadow-2xl" />
        
        {/* Hover Glow */}
        <div 
          className="absolute -inset-4 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" 
          style={{ backgroundColor: `${THEMES[currentTheme].primary}15` }}
        />
      </motion.div>

      {/* Zap Flash Overlay - Optimized for performance */}
      <AnimatePresence>
        {isZap && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: [0, 1, 0.5, 1],
              }}
              transition={{ 
                duration: 0.4, 
                times: [0, 0.2, 0.5, 1],
                ease: "linear"
              }}
              className="absolute inset-0 z-[110] bg-white pointer-events-none"
            />
            {/* Electric Glows - Simplified */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1.5, opacity: [0, 0.5, 0] }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 z-[111] rounded-full blur-[60px] pointer-events-none"
              style={{ backgroundColor: `${THEMES[currentTheme].primary}30` }}
            />
          </>
        )}
      </AnimatePresence>

      <motion.p 
        initial={{ opacity: 0 }}
        animate={isZap ? { opacity: 0 } : { opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-16 text-white/30 text-xs font-mono uppercase tracking-[0.3em]"
      >
        Click the laptop to initialize portfolio
      </motion.p>
    </motion.div>
  );
};

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [theme, setTheme] = useState<ThemeKey>('green');
  const [leafType, setLeafType] = useState<LeafType>('normal');

  useEffect(() => {
    if (!showIntro) {
      const pageText = `System initialized. You are now viewing the ${theme} theme. This portfolio showcases digital experiences crafted with precision and high performance. Explore projects, skills, and contact information below.`;
      const utterance = new SpeechSynthesisUtterance(pageText);
      utterance.rate = 1;
      utterance.pitch = 1.1;
      window.speechSynthesis.cancel(); // Stop any previous speech
      window.speechSynthesis.speak(utterance);
    }
  }, [showIntro, theme]);

  const themeVariables = {
    '--theme-primary': THEMES[theme].primary,
    '--theme-glass': THEMES[theme].glass,
    '--theme-border': THEMES[theme].border,
    '--theme-glow': THEMES[theme].glow,
    '--theme-glow-shadow': THEMES[theme].glowShadow,
  } as React.CSSProperties;

  return (
    <div 
      className="selection:bg-white/30 selection:text-white md:cursor-none"
      style={themeVariables}
    >
      <CustomCursor />
      <BackgroundMusic autoStart={!showIntro} />
      {!showIntro && <FallingLeaves color={THEMES[theme].primary} type={leafType} />}
      {!showIntro && (
        <div className="fixed bottom-8 left-8 z-[1001] flex flex-col gap-4">
          <div className="glass-card p-3 flex flex-col gap-3 border-white/10">
            <div className="text-[10px] font-mono uppercase tracking-widest text-white/40 mb-1">Leaf Core</div>
            <div className="flex gap-3">
              {(['normal', 'creeper', 'thick'] as LeafType[]).map((type) => (
                <button
                  key={type}
                  onClick={() => setLeafType(type)}
                  className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 border",
                    leafType === type 
                      ? "bg-white/10 border-white/30 shadow-[0_0_15px_rgba(255,255,255,0.1)]" 
                      : "bg-white/5 border-white/5 hover:bg-white/10 opacity-40 hover:opacity-100"
                  )}
                  title={`${type.charAt(0).toUpperCase() + type.slice(1)} Leaf`}
                >
                  <div className="w-6 h-6" style={{ color: THEMES[theme].primary }}>
                    {type === 'normal' && (
                      <div 
                        className="w-full h-full rounded-tl-[100%] rounded-br-[100%] relative overflow-hidden"
                        style={{ 
                          backgroundColor: 'currentColor',
                          transform: 'rotate(45deg)',
                        }}
                      />
                    )}
                    {type === 'creeper' && (
                      <svg viewBox="0 0 24 24" className="w-full h-full fill-current">
                        <path d="M12,2C12,2 10,6 6,8C2,10 2,14 6,16C10,18 12,22 12,22C12,22 14,18 18,16C22,14 22,10 18,8C14,6 12,2 12,2Z" />
                      </svg>
                    )}
                    {type === 'thick' && (
                      <svg viewBox="0 0 24 24" className="w-full h-full fill-current">
                        <path d="M12,2C12,2 6,4 4,12C2,20 12,22 12,22C12,22 22,20 20,12C18,4 12,2 12,2Z" />
                      </svg>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      <AnimatePresence mode="wait">
        {showIntro ? (
          <Intro 
            key="intro" 
            onEnter={() => setShowIntro(false)} 
            currentTheme={theme}
            onThemeChange={setTheme}
          />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0, scale: 1.2, filter: "blur(20px) brightness(2)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px) brightness(1)" }}
            transition={{ 
              duration: 1.2, 
              ease: [0.2, 0.8, 0.2, 1],
              opacity: { duration: 0.8 }
            }}
          >
            <Navbar currentTheme={theme} onThemeChange={setTheme} />
            <main>
              <Hero currentTheme={theme} />
              <section id="about" className="py-24 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                  >
                    <h2 className="text-4xl font-display font-bold mb-8">About Me</h2>
                    <div className="space-y-6 text-lg text-white/60 leading-relaxed">
                      <p>
                        I'm a digital architect based in the intersection of design and code. 
                        With over 5 years of experience, I specialize in building immersive 
                        web experiences that don't just work—they feel right.
                      </p>
                      <p>
                        My philosophy is simple: complexity should be hidden behind 
                        intuitive interfaces. I use modern technologies like React and 
                        Tailwind to bring sophisticated designs to life.
                      </p>
                    </div>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="relative aspect-square rounded-3xl overflow-hidden glass-card p-2"
                  >
                    <img 
                      src="https://i.ibb.co.com/RkN8PLGr/unnamed-1.jpg" 
                      alt="Profile" 
                      className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                </div>
              </section>
              <Projects />
              <Reviews />
              <Skills />
              <Contact />
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
