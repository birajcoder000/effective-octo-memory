import React, { useState, useEffect, useRef } from 'react';
import { Github, Youtube, Code, Gamepad2, MousePointer2, Terminal, Cpu, Ghost, Sword, Play } from 'lucide-react';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activeSection, setActiveSection] = useState('hero');

  // Custom Cursor Logic
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    
    // Fake loading screen
    const timer = setTimeout(() => setLoading(false), 2500);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(timer);
    };
  }, []);

  // Smooth scroll
  const scrollTo = (id) => {
    setActiveSection(id);
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className="h-screen w-full bg-black flex flex-col items-center justify-center text-white font-mono z-50 overflow-hidden">
        <div className="animate-pulse mb-4 text-4xl font-black tracking-tighter">INITIALIZING...</div>
        <div className="w-64 h-2 bg-gray-900 border border-white p-0.5">
          <div className="h-full bg-white animate-loading-bar"></div>
        </div>
        <div className="mt-4 text-xs opacity-50">LOADING ASSETS: MINECRAFT_SKINS.PNG...</div>
        <div className="text-xs opacity-50">LOADING ASSETS: ROBLOX_SCRIPTS.LUA...</div>
        <style jsx>{`
          @keyframes loading-bar {
            0% { width: 0%; }
            100% { width: 100%; }
          }
          .animate-loading-bar {
            animation: loading-bar 2s ease-in-out forwards;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white font-mono overflow-x-hidden selection:bg-white selection:text-black cursor-none">
      
      {/* Custom Cursor */}
      <div 
        className="fixed w-8 h-8 border-2 border-white rounded-full pointer-events-none z-[100] mix-blend-difference transition-transform duration-75 flex items-center justify-center"
        style={{ left: mousePos.x - 16, top: mousePos.y - 16 }}
      >
        <div className="w-1 h-1 bg-white rounded-full"></div>
      </div>

      {/* Background Grid & Noise */}
      <div className="fixed inset-0 pointer-events-none opacity-10 z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-0 animate-noise mix-blend-overlay"></div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-40 p-6 flex justify-between items-center mix-blend-difference">
        <div className="font-black text-xl tracking-tighter border-2 border-white px-2 py-1 hover:bg-white hover:text-black transition-colors duration-300">
          BS<span className="animate-blink">_</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-bold tracking-widest">
          {['HERO', 'STATS', 'LOADOUT', 'LOGS'].map((item) => (
            <button 
              key={item}
              onClick={() => scrollTo(item.toLowerCase())}
              className="relative group hover:text-gray-400 transition-colors"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all group-hover:w-full"></span>
            </button>
          ))}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex flex-col justify-center items-center relative z-10 p-4">
        <div className="absolute top-1/4 left-10 md:left-20 animate-float-slow opacity-20">
          <Gamepad2 size={64} />
        </div>
        <div className="absolute bottom-1/4 right-10 md:right-20 animate-float-delayed opacity-20">
          <Code size={64} />
        </div>

        <div className="text-center relative">
          <h2 className="text-xl md:text-2xl font-bold mb-4 tracking-[0.5em] animate-slide-down">LEVEL 14 PLAYER</h2>
          <h1 className="text-6xl md:text-9xl font-black tracking-tighter mb-6 relative group">
            <span className="relative inline-block hover:animate-glitch-1">BIRAJ</span>
            <br className="md:hidden" />
            <span className="relative inline-block md:ml-8 hover:animate-glitch-2">SAHA</span>
          </h1>
          
          <div className="flex flex-col md:flex-row gap-4 items-center justify-center mt-8 animate-slide-up">
            <div className="flex items-center gap-2 border border-white px-4 py-2 hover:bg-white hover:text-black transition-all duration-300 cursor-none group">
              <Youtube size={20} />
              <span className="font-bold">CONTENT CREATOR</span>
            </div>
            <div className="flex items-center gap-2 border border-white px-4 py-2 hover:bg-white hover:text-black transition-all duration-300 cursor-none">
              <Terminal size={20} />
              <span className="font-bold">DEVELOPER</span>
            </div>
            <div className="flex items-center gap-2 border border-white px-4 py-2 hover:bg-white hover:text-black transition-all duration-300 cursor-none">
              <Gamepad2 size={20} />
              <span className="font-bold">GAMER</span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 animate-bounce">
          <MousePointer2 size={24} />
        </div>
      </section>

      {/* Stats / About Section */}
      <section id="stats" className="min-h-screen py-20 px-4 md:px-20 relative z-10 border-t border-gray-900 bg-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-black mb-16 flex items-center gap-4">
            <span className="w-8 h-8 bg-white block"></span>
            PLAYER_STATS
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Character Card */}
            <div className="border-4 border-white p-6 relative group overflow-hidden">
              <div className="absolute inset-0 bg-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 mix-blend-difference"></div>
              
              <div className="flex justify-between items-start mb-8 relative z-10">
                <div>
                  <h3 className="text-3xl font-bold">BIRAJ</h3>
                  <p className="text-gray-400">Class: Builder / Coder</p>
                </div>
                <div className="text-5xl font-black">LVL.14</div>
              </div>

              <div className="space-y-6 relative z-10 font-bold">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>CREATIVITY</span>
                    <span>95%</span>
                  </div>
                  <div className="w-full bg-gray-900 h-4 border border-gray-700">
                    <div className="bg-white h-full w-[95%] animate-pulse"></div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>CODING</span>
                    <span>80%</span>
                  </div>
                  <div className="w-full bg-gray-900 h-4 border border-gray-700">
                    <div className="bg-white h-full w-[80%] animate-pulse delay-75"></div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>PVP SKILL</span>
                    <span>88%</span>
                  </div>
                  <div className="w-full bg-gray-900 h-4 border border-gray-700">
                    <div className="bg-white h-full w-[88%] animate-pulse delay-150"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Favorite Games */}
            <div className="space-y-8">
              <div className="border border-white p-6 hover:bg-gray-900 transition-colors group cursor-none">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-white text-black">
                     <Sword size={24} />
                  </div>
                  <h3 className="text-2xl font-bold">MINECRAFT</h3>
                </div>
                <p className="text-gray-400 mb-4">
                  Bedwars sweat and Creative mode architect. Building massive structures and coding redstone logic.
                </p>
                <div className="flex gap-2">
                  <span className="text-xs border border-gray-600 px-2 py-1">PVP</span>
                  <span className="text-xs border border-gray-600 px-2 py-1">BUILDING</span>
                  <span className="text-xs border border-gray-600 px-2 py-1">REDSTONE</span>
                </div>
              </div>

              <div className="border border-white p-6 hover:bg-gray-900 transition-colors group cursor-none">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-white text-black">
                     <Ghost size={24} />
                  </div>
                  <h3 className="text-2xl font-bold">ROBLOX</h3>
                </div>
                <p className="text-gray-400 mb-4">
                  Scripting games in Lua and creating immersive obbys. grinding simulators and horror games.
                </p>
                <div className="flex gap-2">
                  <span className="text-xs border border-gray-600 px-2 py-1">LUA</span>
                  <span className="text-xs border border-gray-600 px-2 py-1">DEV</span>
                  <span className="text-xs border border-gray-600 px-2 py-1">OBBY</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Loadout / Skills */}
      <section id="loadout" className="min-h-screen py-20 px-4 md:px-20 relative z-10 bg-black flex flex-col justify-center">
        <h2 className="text-4xl md:text-6xl font-black mb-16 text-right flex items-center justify-end gap-4">
          INVENTORY
          <span className="w-8 h-8 bg-white block"></span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto w-full">
            {[
              { icon: <Terminal size={32} />, label: "REACT.JS", sub: "Frontend" },
              { icon: <Cpu size={32} />, label: "LUA", sub: "Scripting" },
              { icon: <Play size={32} />, label: "PREMIERE", sub: "Editing" },
              { icon: <Code size={32} />, label: "HTML/CSS", sub: "Web" },
            ].map((skill, index) => (
              <div key={index} className="aspect-square border border-gray-800 hover:border-white transition-all duration-300 flex flex-col items-center justify-center gap-4 group hover:-translate-y-2 bg-black">
                <div className="group-hover:scale-110 transition-transform duration-300">
                  {skill.icon}
                </div>
                <div className="text-center">
                  <div className="font-bold text-lg">{skill.label}</div>
                  <div className="text-xs text-gray-500 uppercase">{skill.sub}</div>
                </div>
              </div>
            ))}
        </div>
        
        {/* Scrolling marquee */}
        <div className="w-full overflow-hidden mt-20 border-y border-gray-800 py-4">
          <div className="animate-marquee whitespace-nowrap flex gap-12 text-4xl font-black text-gray-800 select-none">
            <span>BUILDING</span>
            <span>GAMING</span>
            <span>CODING</span>
            <span>EDITING</span>
            <span>STREAMING</span>
            <span>BUILDING</span>
            <span>GAMING</span>
            <span>CODING</span>
            <span>EDITING</span>
            <span>STREAMING</span>
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <section id="logs" className="py-20 px-4 md:px-20 border-t-2 border-white bg-black relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-8xl font-black mb-8 animate-pulse">GAME OVER?</h2>
          <p className="text-xl mb-12 font-bold text-gray-400">Not even close. New content loading soon.</p>
          
          <div className="flex flex-wrap justify-center gap-6">
            <button className="px-8 py-4 bg-white text-black font-black text-lg hover:scale-105 transition-transform flex items-center gap-2">
              <Youtube size={24} />
              SUBSCRIBE
            </button>
            <button className="px-8 py-4 border-2 border-white font-black text-lg hover:bg-white hover:text-black transition-colors flex items-center gap-2">
              <Github size={24} />
              GITHUB
            </button>
          </div>

          <div className="mt-20 text-xs text-gray-600 font-mono">
            SYSTEM.ID: BIRAJ_SAHA_PORTFOLIO_V1<br/>
            ALL RIGHTS RESERVED © 2025
          </div>
        </div>
      </section>

      {/* Global CSS for animations */}
      <style jsx global>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes slide-down {
          from { transform: translateY(-50px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes slide-up {
          from { transform: translateY(50px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes noise {
          0%, 100% { background-position: 0 0; }
          10% { background-position: -5% -10%; }
          20% { background-position: -15% 5%; }
          30% { background-position: 7% -25%; }
          40% { background-position: 20% 25%; }
          50% { background-position: -25% 10%; }
          60% { background-position: 15% 5%; }
          70% { background-position: 0% 15%; }
          80% { background-position: 25% 35%; }
          90% { background-position: -10% 10%; }
        }
        
        .animate-float-slow { animation: float-slow 6s ease-in-out infinite; }
        .animate-float-delayed { animation: float-delayed 7s ease-in-out infinite 1s; }
        .animate-slide-down { animation: slide-down 1s ease-out forwards; }
        .animate-slide-up { animation: slide-up 1s ease-out forwards 0.5s opacity-0; }
        .animate-blink { animation: blink 1s step-end infinite; }
        .animate-marquee { animation: marquee 10s linear infinite; }
        .animate-noise { animation: noise 0.5s steps(10) infinite; background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E"); }
        
        /* Glitch Effect */
        @keyframes glitch-skew {
          0% { transform: skew(0deg); }
          20% { transform: skew(-2deg); }
          40% { transform: skew(2deg); }
          60% { transform: skew(-1deg); }
          80% { transform: skew(1deg); }
          100% { transform: skew(0deg); }
        }
        .hover\:animate-glitch-1:hover {
          animation: glitch-skew 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94) both infinite;
          color: white;
        }
        .hover\:animate-glitch-1:hover:before {
          content: attr(data-text);
          position: absolute;
          left: 2px;
          text-shadow: -1px 0 #888;
          top: 0;
          color: white;
          background: black;
          overflow: hidden;
          clip: rect(0, 900px, 0, 0);
          animation: noise-anim-2 3s infinite linear alternate-reverse;
        }
        
        /* Custom Scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: black;
        }
        ::-webkit-scrollbar-thumb {
          background: white;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #ccc;
        }
      `}</style>
    </div>
  );
}