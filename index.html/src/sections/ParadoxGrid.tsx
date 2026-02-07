import { useState } from 'react';
import { 
  Turtle, CircleDot, MessageSquareWarning, Ship, Cat, 
  Users, Clock, Mountain, Scale, DoorOpen, Brain 
} from 'lucide-react';
import { paradoxes, categories, type Paradox } from '../data/paradoxes';

interface ParadoxGridProps {
  onParadoxClick: (paradox: Paradox) => void;
}

const iconMap: Record<string, React.ElementType> = {
  Turtle,
  CircleDot,
  MessageSquareWarning,
  Ship,
  Cat,
  Users,
  Clock,
  Mountain,
  Scale,
  DoorOpen,
  Brain
};

const ParadoxGrid = ({ onParadoxClick }: ParadoxGridProps) => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredParadoxes = selectedCategory === 'all' 
    ? paradoxes 
    : paradoxes.filter(p => p.category === selectedCategory);

  return (
    <section id="paradoxes-section" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 animate-slide-in">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Paradokslar
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Mantığın, zamanın ve gerçekliğin sınırlarını zorlayan düşünce deneyleri
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12 animate-slide-in" style={{ animationDelay: '0.2s' }}>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-white text-black'
                  : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
              style={{
                boxShadow: selectedCategory === category.id 
                  ? `0 0 20px ${category.color}40` 
                  : 'none'
              }}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Paradox Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {filteredParadoxes.map((paradox, index) => {
            const IconComponent = iconMap[paradox.icon];
            
            return (
              <div
                key={paradox.id}
                onClick={() => onParadoxClick(paradox)}
                className="group relative cursor-pointer animate-slide-in"
                style={{ animationDelay: `${0.1 * (index + 1)}s` }}
              >
                <div 
                  className="relative h-full p-5 sm:p-6 rounded-2xl bg-[#1e1e2e] border border-white/10 
                             transition-all duration-300 overflow-hidden
                             hover:border-opacity-50 hover:-translate-y-2 hover:shadow-2xl"
                  style={{
                    borderColor: paradox.color + '30',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
                  }}
                >
                  {/* Hover Glow Effect */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `radial-gradient(circle at 50% 0%, ${paradox.color}15 0%, transparent 70%)`
                    }}
                  />

                  {/* Icon */}
                  <div 
                    className="relative w-12 h-12 rounded-xl flex items-center justify-center mb-4
                               transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: paradox.color + '20' }}
                  >
                    {IconComponent && <IconComponent size={24} style={{ color: paradox.color }} />}
                  </div>

                  {/* Content */}
                  <div className="relative">
                    <span className="text-xs text-slate-500 uppercase tracking-wider mb-2 block">
                      {paradox.philosopher}
                    </span>
                    <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-indigo-300 transition-colors">
                      {paradox.title}
                    </h3>
                    <p className="text-sm text-slate-400 mb-3">
                      {paradox.subtitle}
                    </p>
                    <p className="text-sm text-slate-500 line-clamp-2">
                      {paradox.description}
                    </p>
                  </div>

                  {/* Year Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="text-xs text-slate-600 font-mono">
                      {paradox.year}
                    </span>
                  </div>

                  {/* Bottom Gradient Line */}
                  <div 
                    className="absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${paradox.color}, transparent)`
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredParadoxes.length === 0 && (
          <div className="text-center py-20">
            <p className="text-slate-500">Bu kategoride paradoks bulunmamaktadır.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ParadoxGrid;
