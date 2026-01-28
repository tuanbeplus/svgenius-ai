import React from 'react';
import Sidebar from '../../../components/layout/Sidebar';
import IconCard from '../../../components/ui/IconCard';
import { Layers } from 'lucide-react';
import { IconSettings, GeneratedIcon } from '../../../types/icon';
import { DAILY_LIMIT } from '../../../services/system/rateLimit.service';

interface GeneratorProps {
  settings: IconSettings;
  setSettings: React.Dispatch<React.SetStateAction<IconSettings>>;
  results: GeneratedIcon[];
  favorites: GeneratedIcon[];
  isGenerating: boolean;
  error: string | null;
  remainingRequests: number;
  onGenerate: () => Promise<void>;
  onUpdateIcon: (id: string, newSvgContent: string) => void;
  onToggleFavorite: (icon: GeneratedIcon) => void;
}

const Generator: React.FC<GeneratorProps> = ({
  settings,
  setSettings,
  results,
  favorites,
  isGenerating,
  error,
  remainingRequests,
  onGenerate,
  onUpdateIcon,
  onToggleFavorite
}) => {
  return (
    <section id="generate" className="w-full bg-slate-900/20 border-b border-slate-800">
      <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row gap-8 p-4 sm:p-6 lg:p-8">
        {/* Left Sidebar */}
        <div className="w-full lg:w-[340px] flex-shrink-0">
          <Sidebar 
            settings={settings}
            setSettings={setSettings}
            onGenerate={onGenerate}
            isGenerating={isGenerating}
          />
        </div>

        {/* Right Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Layers className="w-6 h-6 text-indigo-500" />
              Result
            </h2>
            <div className="flex items-center gap-2">
              {/* Rate Limit Counter */}
              <span className="text-xs font-medium px-3 py-1 rounded-full border bg-slate-900 text-slate-400 border-slate-800">
                Free request used {DAILY_LIMIT - remainingRequests}/{DAILY_LIMIT}
              </span>
              {results.length > 0 && (
                <span className="text-xs font-medium px-3 py-1 bg-slate-900 rounded-full text-slate-500 border border-slate-800">
                  Best Match
                </span>
              )}
            </div>
          </div>

          {error && (
            <div className="w-full p-4 mb-6 bg-red-900/20 border border-red-900/50 rounded-lg text-red-200 text-sm flex items-center gap-3">
              <span className="text-red-500 text-xl">!</span>
              {error}
            </div>
          )}

          {/* Initial State */}
          {!isGenerating && results.length === 0 && !error && (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-slate-800 rounded-2xl bg-slate-900/20 min-h-[400px]">
              <div className="w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-blue-900/10">
                <Layers className="w-10 h-10 text-slate-700" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Ready to Create?</h3>
              <p className="text-slate-500 max-w-md">
                Configure your settings on the left and click "Generate" to see your custom AI-crafted SVG icon.
              </p>
            </div>
          )}

          {/* Results Area */}
          {(results.length > 0 || isGenerating) && (
            <div className={`grid gap-6 mb-6 ${ (results.length > 1 || (isGenerating && settings.count > 1)) ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'}`}>
              {results.map((icon) => (
                <IconCard 
                  key={icon.id} 
                  icon={icon} 
                  onUpdate={(newContent) => onUpdateIcon(icon.id, newContent)}
                  isFavorite={favorites.some(fav => fav.svgContent === icon.svgContent)}
                  onToggleFavorite={() => onToggleFavorite(icon)}
                />
              ))}
              
              {/* Loading Skeletons inside the grid */}
              {isGenerating && Array.from({ length: Math.max(0, settings.count - results.length) }).map((_, i) => (
                <div key={`skeleton-${i}`} className="bg-slate-900 rounded-xl border border-slate-800 p-8 flex flex-col gap-4 animate-pulse h-[420px]">
                  <div className="flex-1 bg-slate-800/50 rounded-lg w-full"></div>
                  <div className="h-6 bg-slate-800/50 rounded w-1/4"></div>
                  <div className="h-40 bg-slate-800/50 rounded w-full"></div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Generator;
