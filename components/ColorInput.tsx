import React, { useState, useEffect } from 'react';
import { HctColorData, parseColorsFromText, getContrastText } from '../utils/color';
import { Trash2, Plus, AlertCircle } from 'lucide-react';

interface ColorInputProps {
  onColorsChange: (colors: HctColorData[]) => void;
}

const DEFAULT_COLORS = `
#FF0000
#00FF00
#0000FF
#F5F5F5
#121212
#FFD700
#4848F8
`;

export const ColorInput: React.FC<ColorInputProps> = ({ onColorsChange }) => {
  const [textInput, setTextInput] = useState(DEFAULT_COLORS.trim());
  const [parsedColors, setParsedColors] = useState<HctColorData[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const colors = parseColorsFromText(textInput);
    setParsedColors(colors);
    onColorsChange(colors);
    if (textInput.trim() && colors.length === 0) {
       setError("No valid HEX codes found.");
    } else {
        setError(null);
    }
  }, [textInput, onColorsChange]);

  const handleClear = () => {
      setTextInput('');
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 border-r border-slate-700 w-80 shadow-xl z-10">
      <div className="p-4 border-b border-slate-700 bg-slate-900">
        <h2 className="text-lg font-semibold text-white flex items-center gap-2">
          <span className="w-2 h-6 bg-indigo-500 rounded-full"></span>
          Input Colors
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Paste HEX codes (e.g., #4848F8)
        </p>
      </div>

      <div className="flex-1 p-4 flex flex-col gap-4 overflow-hidden">
        <div className="flex flex-col gap-2 flex-shrink-0 h-1/3 min-h-[150px]">
          <div className="flex justify-between items-center">
             <label className="text-xs uppercase font-bold text-slate-500 tracking-wider">Raw Input</label>
             <button 
                onClick={handleClear}
                className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 transition-colors"
             >
                <Trash2 size={12} /> Clear
             </button>
          </div>
          <textarea
            className="w-full h-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-slate-200 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none placeholder-slate-600"
            placeholder="#FF5733&#10;#33FF57&#10;..."
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
          />
           {error && (
            <div className="flex items-center gap-2 text-red-400 text-xs mt-1">
              <AlertCircle size={12} />
              <span>{error}</span>
            </div>
          )}
        </div>

        <div className="flex-1 flex flex-col min-h-0">
          <div className="flex justify-between items-center mb-2">
             <label className="text-xs uppercase font-bold text-slate-500 tracking-wider">
                Parsed ({parsedColors.length})
             </label>
          </div>
          
          <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar">
            <div className="grid grid-cols-1 gap-2">
              {parsedColors.map((color) => (
                <div 
                    key={color.id} 
                    className="flex items-center gap-3 bg-slate-800/50 p-2 rounded-md border border-slate-700/50 hover:border-indigo-500/50 transition-colors group"
                >
                  <div 
                    className="w-10 h-10 rounded-md shadow-inner ring-1 ring-white/10 flex-shrink-0"
                    style={{ backgroundColor: color.hex }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-mono font-bold text-slate-200">{color.hex}</p>
                    <div className="flex gap-2 text-[10px] text-slate-400 font-mono">
                      <span>H:{Math.round(color.hue)}</span>
                      <span>C:{Math.round(color.chroma)}</span>
                      <span>T:{Math.round(color.tone)}</span>
                    </div>
                  </div>
                </div>
              ))}
              {parsedColors.length === 0 && !error && (
                  <div className="text-center py-8 text-slate-600 text-sm italic">
                      List is empty
                  </div>
              )}
            </div>
          </div>
        </div>
      </div>
      
      <div className="p-3 border-t border-slate-800 text-center">
         <p className="text-[10px] text-slate-600">Material Design HCT Model</p>
      </div>
    </div>
  );
};
