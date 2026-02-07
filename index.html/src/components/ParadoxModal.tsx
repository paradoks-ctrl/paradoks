import { useEffect, useRef } from 'react';
import { X, Calendar, User, MapPin, BookOpen } from 'lucide-react';
import { type Paradox } from '../data/paradoxes';

interface ParadoxModalProps {
  paradox: Paradox;
  onClose: () => void;
}

const ParadoxModal = ({ paradox, onClose }: ParadoxModalProps) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  const formatExplanation = (text: string) => {
    const lines = text.split('\n');
    const elements: React.ReactElement[] = [];
    let key = 0;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      
      if (!line) {
        elements.push(<div key={key++} className="h-4" />);
        continue;
      }

      if (line.startsWith('**') && line.endsWith('**')) {
        // Bold heading
        elements.push(
          <h4 key={key++} className="text-lg font-semibold text-white mt-6 mb-3">
            {line.replace(/\*\*/g, '')}
          </h4>
        );
      } else if (line.startsWith('## ')) {
        // Section heading
        elements.push(
          <h3 key={key++} className="text-xl font-bold text-indigo-300 mt-8 mb-4">
            {line.replace('## ', '')}
          </h3>
        );
      } else if (line.match(/^\d+\./)) {
        // Numbered list
        elements.push(
          <div key={key++} className="flex gap-3 mb-2">
            <span className="text-indigo-400 font-mono flex-shrink-0">{line.match(/^\d+/)?.[0]}.</span>
            <span className="text-slate-300">{line.replace(/^\d+\./, '').trim()}</span>
          </div>
        );
      } else if (line.startsWith('- ')) {
        // Bullet list
        elements.push(
          <div key={key++} className="flex gap-3 mb-2 ml-4">
            <span className="text-indigo-400 flex-shrink-0 mt-1.5">•</span>
            <span className="text-slate-300">{line.replace('- ', '')}</span>
          </div>
        );
      } else if (line.startsWith('> ')) {
        // Quote
        elements.push(
          <blockquote key={key++} className="border-l-4 border-indigo-500 pl-4 my-4 italic text-slate-400">
            {line.replace('> ', '')}
          </blockquote>
        );
      } else {
        // Regular paragraph
        elements.push(
          <p key={key++} className="text-slate-300 leading-relaxed mb-3">
            {line}
          </p>
        );
      }
    }

    return elements;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        ref={modalRef}
        className="relative w-full max-w-4xl max-h-[90vh] bg-[#1e1e2e] rounded-3xl overflow-hidden border border-white/10 shadow-2xl animate-slide-in"
        style={{
          boxShadow: `0 0 60px ${paradox.color}20`
        }}
      >
        {/* Header */}
        <div 
          className="relative p-6 sm:p-8 border-b border-white/10"
          style={{
            background: `linear-gradient(135deg, ${paradox.color}10 0%, transparent 50%)`
          }}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center
                       text-slate-400 hover:text-white hover:bg-white/10 transition-all hover:rotate-90"
          >
            <X size={20} />
          </button>

          {/* Title Section */}
          <div className="pr-12">
            <div className="flex items-center gap-3 mb-3">
              <span 
                className="px-3 py-1 rounded-full text-xs font-medium"
                style={{ 
                  backgroundColor: paradox.color + '20',
                  color: paradox.color 
                }}
              >
                {paradox.category === 'logic' && 'Mantık'}
                {paradox.category === 'physics' && 'Fizik'}
                {paradox.category === 'time' && 'Zaman'}
                {paradox.category === 'identity' && 'Kimlik'}
                {paradox.category === 'probability' && 'Olasılık'}
                {paradox.category === 'ethics' && 'Etik/Diğer'}
              </span>
              <span className="text-slate-500 text-sm">{paradox.year}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2">
              {paradox.title}
            </h2>

            <p className="text-lg text-slate-400">
              {paradox.subtitle}
            </p>
          </div>

          {/* Meta Info */}
          <div className="flex flex-wrap gap-4 mt-6 pt-6 border-t border-white/5">
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <User size={16} className="text-indigo-400" />
              <span>{paradox.philosopher}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <MapPin size={16} className="text-indigo-400" />
              <span>{paradox.origin}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <Calendar size={16} className="text-indigo-400" />
              <span>{paradox.year}</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 overflow-y-auto max-h-[50vh] sm:max-h-[55vh]">
          {/* Description */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
              <BookOpen size={20} className="text-indigo-400" />
              Özet
            </h3>
            <p className="text-slate-300 leading-relaxed text-lg">
              {paradox.description}
            </p>
          </div>

          {/* Full Explanation */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <span 
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: paradox.color + '20' }}
              >
                <span style={{ color: paradox.color }}>?</span>
              </span>
              Detaylı Açıklama
            </h3>
            <div className="prose prose-invert max-w-none">
              {formatExplanation(paradox.fullExplanation)}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-white/10 bg-white/5">
          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-white/10 text-white font-medium
                       hover:bg-white/20 transition-colors"
          >
            Kapat
          </button>
        </div>
      </div>
    </div>
  );
};

export default ParadoxModal;
