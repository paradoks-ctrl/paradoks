import { useEffect, useState } from 'react';
import { ChevronDown, Brain, Infinity, Clock } from 'lucide-react';

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToContent = () => {
    const element = document.getElementById('paradoxes-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-[#0a0a0f]">
        {/* Gradient Orbs */}
        <div
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full animate-pulse-slow"
          style={{
            background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%)',
            filter: 'blur(60px)',
            transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
            animation: 'pulse 8s ease-in-out infinite'
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.12) 0%, transparent 70%)',
            filter: 'blur(50px)',
            transform: `translate(${-mousePosition.x}px, ${-mousePosition.y}px)`,
            animation: 'pulse 10s ease-in-out infinite reverse'
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(236, 72, 153, 0.1) 0%, transparent 70%)',
            filter: 'blur(40px)',
            animation: 'pulse 6s ease-in-out infinite'
          }}
        />

        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}

        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Floating Icons */}
        <div
          className="absolute -left-20 top-0 text-indigo-500/30 animate-float"
          style={{ animationDuration: '4s' }}
        >
          <Brain size={48} />
        </div>
        <div
          className="absolute -right-16 top-20 text-purple-500/30 animate-float"
          style={{ animationDuration: '5s', animationDelay: '0.5s' }}
        >
          <Infinity size={40} />
        </div>
        <div
          className="absolute left-10 -bottom-10 text-pink-500/30 animate-float"
          style={{ animationDuration: '3.5s', animationDelay: '1s' }}
        >
          <Clock size={36} />
        </div>

        {/* Badge */}
        <div className="mb-8 animate-fade-in">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-slate-300">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            Felsefi Düşünce Deneyleri
          </span>
        </div>

        {/* Main Title */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight animate-fade-in-up">
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Paradokslar
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl sm:text-2xl md:text-3xl text-slate-400 mb-4 font-light animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Mantığın Sınırlarında Bir Yolculuk
        </p>

        {/* Description */}
        <p className="text-base sm:text-lg text-slate-500 max-w-2xl mx-auto mb-12 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          İlk bakışta doğru görünen düşüncelerin, derinlemesine incelendiğinde 
          nasıl çelişkilere dönüştüğünü keşfedin. Zeno'dan Gödel'e, 
          antik çağdan modern bilime felsefenin en büyüleyici bulmacaları.
        </p>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-8 sm:gap-12 mb-16 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          {[
            { value: '11', label: 'Paradoks' },
            { value: '2500+', label: 'Yıllık Tarih' },
            { value: '6', label: 'Kategori' }
          ].map((stat, idx) => (
            <div
              key={idx}
              className="text-center hover:scale-105 transition-transform"
            >
              <div className="text-2xl sm:text-3xl font-bold text-white mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-slate-500">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={scrollToContent}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 hover:text-white transition-colors cursor-pointer animate-bounce"
        >
          <span className="text-sm">Keşfet</span>
          <ChevronDown size={24} />
        </button>
      </div>
    </section>
  );
};

export default Hero;
