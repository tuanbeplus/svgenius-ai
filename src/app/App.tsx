import React, { useState, useEffect } from 'react';
import MainLayout from '../features/icon-generator/components/MainLayout';
import Hero from '../components/marketing/Hero';
import Generator from '../features/icon-generator/components/Generator';
import { IconSettings, IconStyle, GeneratedIcon } from '../types/icon';
import { generateIcons } from '../services/ai/gemini.service';
import { checkRateLimit, incrementUsage, getRemainingRequests, getTimeUntilReset, DAILY_LIMIT } from '../services/system/rateLimit.service';
import Lenis from 'lenis';
import Features from '../components/marketing/Features';
import IconShowcase from '../components/marketing/IconShowcase';
import About from '../components/marketing/About';
import Pricing from '../components/marketing/Pricing';
import Donate from '../components/marketing/Donate';

const App: React.FC = () => {
  const [settings, setSettings] = useState<IconSettings>({
    prompt: '',
    style: IconStyle.REGULAR,
    size: 48,
    color: '#FFFFFF', 
    count: 1,
  });

  const [results, setResults] = useState<GeneratedIcon[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('svgenius_last_result');
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });
  
  const [favorites, setFavorites] = useState<GeneratedIcon[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('svgenius_favorites');
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [remainingRequests, setRemainingRequests] = useState(DAILY_LIMIT);

  useEffect(() => {
    setRemainingRequests(getRemainingRequests());

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (results.length > 0) {
      localStorage.setItem('svgenius_last_result', JSON.stringify(results));
    }
  }, [results]);

  useEffect(() => {
    localStorage.setItem('svgenius_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const handleUpdateIcon = (id: string, newSvgContent: string) => {
    setResults(prevResults => prevResults.map(icon => 
      icon.id === id ? { ...icon, svgContent: newSvgContent } : icon
    ));
  };

  const handleToggleFavorite = (icon: GeneratedIcon) => {
    setFavorites(prev => {
      const exists = prev.some(fav => fav.svgContent === icon.svgContent);
      if (exists) {
        return prev.filter(fav => fav.svgContent !== icon.svgContent);
      } else {
        return [...prev, { ...icon, id: `${icon.id}-fav-${Date.now()}` }];
      }
    });
  };

  const handleGenerate = async () => {
    if (!settings.prompt.trim()) return;

    const { allowed, remaining } = checkRateLimit();
    if (!allowed) {
      const resetTime = getTimeUntilReset();
      setError(`Daily limit reached (${DAILY_LIMIT}/${DAILY_LIMIT}). Your limit will reset in ${resetTime}.`);
      return;
    }

    setIsGenerating(true);
    setError(null);
    setResults([]); 

    try {
      // Sequential generation to show results as they come in
      for (let i = 0; i < settings.count; i++) {
        const icons = await generateIcons(settings, i);
        const iconsWithIds = icons.map((icon, index) => ({
          ...icon,
          id: `${Date.now()}-${i}-${index}`
        }));
        
        setResults(prev => [...prev, ...iconsWithIds]);
      }
      
      incrementUsage();
      setRemainingRequests(getRemainingRequests());
    } catch (err: any) {
      console.error(err);
      setError("Failed to generate icons. Please check your API key or try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <MainLayout>
      <Hero />
      <Generator 
        settings={settings}
        setSettings={setSettings}
        results={results}
        favorites={favorites}
        isGenerating={isGenerating}
        error={error}
        remainingRequests={remainingRequests}
        onGenerate={handleGenerate}
        onUpdateIcon={handleUpdateIcon}
        onToggleFavorite={handleToggleFavorite}
      />
      <IconShowcase />
      <Features />
      <Pricing />
      <About />
      <Donate />
    </MainLayout>
  );
};

export default App;
