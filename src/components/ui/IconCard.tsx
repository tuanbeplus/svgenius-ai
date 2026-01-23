import React, { useState, useEffect } from 'react';
import { GeneratedIcon } from '../../types/icon';
import { Copy, Check, Download, Bookmark } from 'lucide-react';
import Editor from 'react-simple-code-editor';
import { highlight, languages } from 'prismjs';
import 'prismjs/components/prism-markup';
import 'prismjs/themes/prism-tomorrow.css';

interface IconCardProps {
  icon: GeneratedIcon;
  onUpdate?: (newContent: string) => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

// Robust formatting function handling more edge cases to pretty print SVG
const prettyPrintSvg = (sourceXml: string) => {
  const xmlDoc = new DOMParser().parseFromString(sourceXml, 'application/xml');
  const errorNode = xmlDoc.querySelector('parsererror');
  if (errorNode) {
      return sourceXml; // Return original if parse fails
  }

  const formatNode = (node: Node, level: number): string => {
      const indent = '  '.repeat(level);
      if (node.nodeType === Node.TEXT_NODE) {
           const text = node.textContent?.trim();
           return text ? `${indent}${text}\n` : '';
      }
      if (node.nodeType === Node.ELEMENT_NODE) {
          const element = node as Element;
          let output = `${indent}<${element.tagName}`;
          
          // Attributes
          for (let i = 0; i < element.attributes.length; i++) {
              const attr = element.attributes[i];
              output += ` ${attr.name}="${attr.value}"`;
          }

          if (element.childNodes.length === 0) {
              return `${output} />\n`;
          } else {
              output += '>\n';
              for (let i = 0; i < element.childNodes.length; i++) {
                  output += formatNode(element.childNodes[i], level + 1);
              }
              return `${output}${indent}</${element.tagName}>\n`;
          }
      }
      return '';
  };

  // Skip document node, go straight to root element
  if (xmlDoc.documentElement) {
     return formatNode(xmlDoc.documentElement, 0).trim();
  }
  return sourceXml;
};

const IconCard: React.FC<IconCardProps> = ({ icon, onUpdate, isFavorite, onToggleFavorite }) => {
  const [copied, setCopied] = useState(false);
  // Initialize with formatted code
  const [code, setCode] = useState(() => prettyPrintSvg(icon.svgContent));

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // handleSave removed - replaced by onToggleFavorite prop

  const handleDownload = () => {
    const blob = new Blob([code], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${icon.name.replace(/\s+/g, '-').toLowerCase()}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden hover:border-slate-600 transition-all duration-300 shadow-sm hover:shadow-md group flex flex-col">
      {/* Visual Preview Area - Uses current code for live preview */}
      <div className="p-8 flex items-center justify-center bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-opacity-5 relative min-h-[160px]">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/50 to-slate-900/0 pointer-events-none" />
        <div 
          className="relative z-10 transition-transform duration-300 drop-shadow-2xl"
          dangerouslySetInnerHTML={{ __html: code }}
        />
      </div>

      {/* Action Bar */}
      <div className="px-4 py-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between shrink-0">
        <span className="text-xs font-medium text-slate-400 uppercase tracking-wider truncate max-w-[120px]" title={icon.name}>
          {icon.name}
        </span>
        <div className="flex gap-2">
          {/* Save Button */}
          <div className="group/save relative flex items-center">
            <button 
              onClick={onToggleFavorite}
              className={`p-1.5 rounded-md transition-colors ${isFavorite ? 'text-slate-400 bg-slate-800' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
              title={isFavorite ? "Remove from saved" : "Save to collection"}
            >
              <Bookmark className={`w-4 h-4 ${isFavorite ? 'fill-slate-400' : ''}`} />
            </button>
            <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover/save:block w-max max-w-[200px] px-3 py-1.5 bg-slate-800 text-xs text-slate-200 rounded border border-slate-700 shadow-xl z-50 pointer-events-none opacity-0 group-hover/save:opacity-100 transition-opacity duration-200">
              {isFavorite ? "Saved" : "Save"}
              <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-[6px] border-r-[6px] border-t-[6px] border-l-transparent border-r-transparent border-t-slate-800"></div>
            </div>
          </div>

          <div className="group/download relative flex items-center">
            <button 
              onClick={handleDownload}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-md transition-colors"
              title="Download SVG"
            >
              <Download className="w-4 h-4" />
            </button>
            <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover/download:block w-max max-w-[200px] px-3 py-1.5 bg-slate-800 text-xs text-slate-200 rounded border border-slate-700 shadow-xl z-50 pointer-events-none opacity-0 group-hover/download:opacity-100 transition-opacity duration-200">
              Download
              <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-[6px] border-r-[6px] border-t-[6px] border-l-transparent border-r-transparent border-t-slate-800"></div>
            </div>
          </div>
          <div className="group/copy relative flex items-center">
            <button 
              onClick={handleCopy}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-md transition-colors flex items-center gap-1.5"
              title="Copy SVG Code"
            >
              {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
            </button>
            <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover/copy:block w-max max-w-[200px] px-3 py-1.5 bg-slate-800 text-xs text-slate-200 rounded border border-slate-700 shadow-xl z-50 pointer-events-none opacity-0 group-hover/copy:opacity-100 transition-opacity duration-200">
              Copy
              <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-[6px] border-r-[6px] border-t-[6px] border-l-transparent border-r-transparent border-t-slate-800"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Code Snippet Area - Editable */}
      <div className="bg-slate-950 p-4 border-t border-slate-800 relative group/code grow flex flex-col min-h-[200px]">
        <div className="absolute top-0 right-0 p-2 z-10 opacity-0 group-hover/code:opacity-100 transition-opacity pointer-events-none">
            <span className="text-[10px] text-slate-500 bg-slate-900 px-2 py-1 rounded border border-slate-800">Editable</span>
        </div>
        <div className="font-mono text-sm h-full max-h-[300px] overflow-auto custom-scrollbar rounded bg-slate-900 border border-slate-800/50">
          <Editor
            value={code}
            onValueChange={(newCode) => {
              setCode(newCode);
              onUpdate?.(newCode);
            }}
            highlight={code => highlight(code, languages.markup, 'markup')}
            padding={16}
            style={{
              fontFamily: '"Fira code", "Fira Mono", monospace',
              fontSize: 12,
              backgroundColor: 'transparent',
              minHeight: '100%',
            }}
            textareaClassName="focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};

export default IconCard;