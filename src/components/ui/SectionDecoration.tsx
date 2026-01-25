import React from 'react';
import { LucideIcon } from 'lucide-react';

interface DecorationIcon {
  Icon: LucideIcon;
  size: number;
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  delay: string;
  color: string;
}

interface SectionDecorationProps {
  leftIcons: DecorationIcon[];
  rightIcons: DecorationIcon[];
  opacity?: string;
}

const SectionDecoration: React.FC<SectionDecorationProps> = ({ 
  leftIcons, 
  rightIcons, 
  opacity = "opacity-10" 
}) => {
  return (
    <>
      {/* Left Cluster */}
      <div className={`absolute inset-0 pointer-events-none overflow-hidden ${opacity}`}>
        {leftIcons.map((item, idx) => (
          <div 
            key={`left-${idx}`}
            className={`absolute animate-float transition-opacity duration-1000 ${item.color}`}
            style={{ 
              top: item.top, 
              bottom: item.bottom,
              left: item.left, 
              animationDelay: item.delay,
              filter: 'blur(0.4px)' 
            }}
          >
            <item.Icon size={item.size} />
          </div>
        ))}
      </div>

      {/* Right Cluster */}
      <div className={`absolute inset-0 pointer-events-none overflow-hidden ${opacity}`}>
        {rightIcons.map((item, idx) => (
          <div 
            key={`right-${idx}`}
            className={`absolute animate-float transition-opacity duration-1000 ${item.color}`}
            style={{ 
              top: item.top, 
              bottom: item.bottom,
              right: item.right, 
              animationDelay: item.delay,
              filter: 'blur(0.4px)' 
            }}
          >
            <item.Icon size={item.size} />
          </div>
        ))}
      </div>
    </>
  );
};

export default SectionDecoration;
