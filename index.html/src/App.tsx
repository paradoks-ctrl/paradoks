import { useState, useEffect } from 'react';
import Hero from './sections/Hero';
import ParadoxGrid from './sections/ParadoxGrid';
import ParadoxModal from './components/ParadoxModal';
import ScrollProgress from './components/ScrollProgress';
import { type Paradox } from './data/paradoxes';
import './App.css';

function App() {
  const [selectedParadox, setSelectedParadox] = useState<Paradox | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isModalOpen]);

  const handleParadoxClick = (paradox: Paradox) => {
    setSelectedParadox(paradox);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedParadox(null), 300);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white overflow-x-hidden">
      <ScrollProgress />
      
      <main>
        <Hero />
        <ParadoxGrid onParadoxClick={handleParadoxClick} />
      </main>

      <footer className="py-12 px-4 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-slate-400 text-sm animate-fade-in">
            Paradokslar - Felsefi Düşünce Deneyleri
          </p>
          <p className="text-slate-500 text-xs mt-2 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            "Gerçeklik, sezgilerimizin ötesinde gizlidir."
          </p>
        </div>
      </footer>

      {isModalOpen && selectedParadox && (
        <ParadoxModal 
          paradox={selectedParadox} 
          onClose={handleCloseModal} 
        />
      )}
    </div>
  );
}

export default App;
