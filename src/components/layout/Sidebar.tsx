import React from 'react';
import { IconSettings, IconStyle } from '../../types/icon';
import { Settings2, Type, Palette, Scaling, Wand2, Minus, Plus, Info, Layers } from 'lucide-react';
import Tooltip from '../ui/Tooltip';

interface SidebarProps {
  settings: IconSettings;
  setSettings: React.Dispatch<React.SetStateAction<IconSettings>>;
  onGenerate: () => void;
  isGenerating: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ settings, setSettings, onGenerate, isGenerating }) => {

  const handleChange = (field: keyof IconSettings, value: any) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleSizeChange = (delta: number) => {
    const newSize = Math.max(16, Math.min(512, settings.size + delta));
    handleChange('size', newSize);
  };

  // Helper to ensure color picker gets a valid 6-digit hex
  const getValidHex = (color: string) => {
    // Remove # if present
    const clean = color.replace('#', '');
    
    // Check if it's a valid 3-digit hex
    if (/^[0-9A-Fa-f]{3}$/.test(clean)) {
      return '#' + clean.split('').map(c => c + c).join('');
    }
    
    // Check if it's a valid 6-digit hex
    if (/^[0-9A-Fa-f]{6}$/.test(clean)) {
      return '#' + clean;
    }

    // Fallback for invalid or empty, keeps the input controllable but color picker happy
    return '#FFFFFF'; 
  };

  return (
    <aside className="w-full rounded-lg lg:w-80 flex-shrink-0 bg-slate-900 border border-slate-800 h-fit lg:top-24 overflow-y-visible p-6 space-y-8 z-20">
      
      <div>
        <h2 className="text-lg font-semibold text-white mb-1 flex items-center gap-2">
          <Settings2 className="w-5 h-5 text-blue-400" />
          Configuration
        </h2>
        <p className="text-sm text-slate-400">Customize your icon parameters.</p>
      </div>

      {/* Prompt Input */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
            <label className="block text-sm font-medium text-slate-300">
            Name & Description
            </label>
            <Tooltip content="Describe the object, action, or concept you want to visualize.">
                <Info className="w-3.5 h-3.5 text-slate-500 cursor-help" />
            </Tooltip>
        </div>
        <textarea
          className="w-full h-24 bg-slate-950 border border-slate-700 rounded-lg p-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none font-sans"
          placeholder="e.g. A circle loading animation icon..."
          value={settings.prompt}
          onChange={(e) => handleChange('prompt', e.target.value)}
        />
      </div>

      {/* Style Selection */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
            <Type className="w-4 h-4 text-slate-500" />
            Style
            </label>
            <Tooltip content="Select the visual weight and complexity of the icon.">
                <Info className="w-3.5 h-3.5 text-slate-500 cursor-help" />
            </Tooltip>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {Object.values(IconStyle).map((style) => (
            <button
              key={style}
              onClick={() => handleChange('style', style)}
              className={`w-full px-3 py-2 text-sm rounded-md border transition-all duration-200 ${
                  settings.style === style
                  ? 'bg-blue-500/10 border-blue-500 text-blue-400'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600'
              }`}
              >
              {style}
            </button>
          ))}
        </div>
      </div>

      {/* Color Picker */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
            <Palette className="w-4 h-4 text-slate-500" />
            Color
            </label>
            <Tooltip content="Choose a color for the SVG fill/stroke. Defaults to White (#FFFFFF).">
                <Info className="w-3.5 h-3.5 text-slate-500 cursor-help" />
            </Tooltip>
        </div>
        <div className="flex items-center gap-3">
          <Tooltip content="Click to open system color picker">
            <div className="relative overflow-hidden w-8 h-8 rounded-full border border-slate-700 shadow-inner shrink-0 cursor-pointer">
                <input
                type="color"
                value={getValidHex(settings.color)}
                onChange={(e) => handleChange('color', e.target.value)}
                className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] p-0 cursor-pointer border-0"
                />
            </div>
          </Tooltip>
          <input
            type="text"
            value={settings.color}
            onChange={(e) => handleChange('color', e.target.value)}
            placeholder="#HEX"
            className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-base text-white focus:outline-none focus:border-blue-500 transition-colors uppercase"
          />
        </div>
      </div>

      {/* Size Input */}
      <div className="space-y-3">
         <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <Scaling className="w-4 h-4 text-slate-500" />
                Size (px)
                </label>
            </div>
         </div>
         
         <div className="flex items-center gap-2">
           <Tooltip content="Decrease size">
            <button 
                onClick={() => handleSizeChange(-8)}
                className="p-2 bg-slate-950 border border-slate-700 rounded-lg hover:border-slate-500 text-slate-400 hover:text-white transition-colors"
            >
                <Minus className="w-4 h-4" />
            </button>
           </Tooltip>
           
           <Tooltip content="Output dimension (width/height)">
            <input
                type="number"
                value={settings.size}
                onChange={(e) => handleChange('size', parseInt(e.target.value) || 16)}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white text-center focus:outline-none focus:border-blue-500 transition-colors appearance-none"
            />
           </Tooltip>
           
           <Tooltip content="Increase size">
            <button 
                onClick={() => handleSizeChange(8)}
                className="p-2 bg-slate-950 border border-slate-700 rounded-lg hover:border-slate-500 text-slate-400 hover:text-white transition-colors"
            >
                <Plus className="w-4 h-4" />
            </button>
           </Tooltip>
         </div>
      </div>

       {/* Number of Results */}
       <div className="space-y-3">
         <div className="flex items-center gap-2">
             <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
             <Layers className="w-4 h-4 text-slate-500" />
             Number of Results
             </label>
             <Tooltip content="Choose how many variations to generate sequentially.">
                 <Info className="w-3.5 h-3.5 text-slate-500 cursor-help" />
             </Tooltip>
         </div>
         <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800">
           {[1, 2, 3, 4].map((num) => (
             <button
               key={num}
               onClick={() => handleChange('count', num)}
               className={`flex-1 py-1.5 border text-sm font-medium rounded-md transition-all duration-200 ${
                 settings.count === num
                   ? 'bg-blue-500/10 border-blue-500 text-blue-500 shadow-lg'
                   : 'text-slate-500 border-slate-800/0 hover:text-slate-300'
               }`}
             >
               {num}
             </button>
           ))}
         </div>
       </div>

      {/* Generate Button */}
      <div className="pt-4">
        <button
          onClick={onGenerate}
          disabled={isGenerating || !settings.prompt.trim()}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 transform disabled:opacity-50 disabled:cursor-default shadow-lg shadow-blue-900/20"
        >
          {isGenerating ? (
            <>
               <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
               <span>Generating...</span>
            </>
          ) : (
            <>
              <Wand2 className="w-5 h-5" />
              <span>Generate Icon</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;