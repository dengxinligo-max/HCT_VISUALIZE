import React, { useState } from 'react';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ZAxis,
  Cell
} from 'recharts';
import { HctColorData, getContrastText } from '../utils/color';
import { clsx } from 'clsx';

interface View2DProps {
  colors: HctColorData[];
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-slate-900/90 backdrop-blur border border-slate-700 p-3 rounded shadow-xl text-xs z-50">
         <div className="flex items-center gap-2 mb-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: data.hex }}></div>
            <p className="font-bold text-white text-sm">{data.hex}</p>
         </div>
         <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-slate-300 font-mono">
            <span>Hue:</span> <span className="text-white">{Math.round(data.hue)}°</span>
            <span>Tone:</span> <span className="text-white">{Math.round(data.tone)}</span>
            <span>Chroma:</span> <span className="text-white">{Math.round(data.chroma)}</span>
         </div>
      </div>
    );
  }
  return null;
};

export const View2D: React.FC<View2DProps> = ({ colors }) => {
  const [yAxisMode, setYAxisMode] = useState<'tone' | 'chroma'>('tone');

  return (
    <div className="w-full h-full bg-slate-950 p-8 flex flex-col">
      <div className="mb-4 flex justify-between items-end">
          <div>
            <h3 className="text-white font-semibold text-lg">
                {yAxisMode === 'tone' ? 'Hue vs Tone' : 'Hue vs Chroma'} Distribution
            </h3>
            <p className="text-slate-400 text-sm">
                {yAxisMode === 'tone' 
                    ? 'Visualize color lightness (Tone) across hue spectrum' 
                    : 'Visualize color intensity (Chroma) across hue spectrum'}
            </p>
          </div>
          
          <div className="flex items-center gap-4">
             {/* Toggle */}
             <div className="bg-slate-900 border border-slate-700 rounded-lg p-1 flex">
                <button
                    onClick={() => setYAxisMode('tone')}
                    className={clsx(
                        "px-3 py-1 text-xs font-medium rounded transition-colors",
                        yAxisMode === 'tone' ? "bg-slate-700 text-white" : "text-slate-400 hover:text-slate-200"
                    )}
                >
                    Hue - Tone
                </button>
                <button
                    onClick={() => setYAxisMode('chroma')}
                    className={clsx(
                        "px-3 py-1 text-xs font-medium rounded transition-colors",
                        yAxisMode === 'chroma' ? "bg-slate-700 text-white" : "text-slate-400 hover:text-slate-200"
                    )}
                >
                    Hue - Chroma
                </button>
             </div>

             <div className="flex gap-4 text-xs text-slate-500 border-l border-slate-800 pl-4">
                 <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-slate-700"></span>
                    X: Hue
                 </span>
                 <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-slate-700"></span>
                    Y: {yAxisMode === 'tone' ? 'Tone' : 'Chroma'}
                 </span>
             </div>
          </div>
      </div>
      
      <div className="flex-1 min-h-0 bg-slate-900/50 rounded-xl border border-slate-800 p-4 relative">
          {/* Hue Gradient Background Helper */}
          <div className="absolute inset-x-12 bottom-12 h-2 rounded-full opacity-30 pointer-events-none" 
               style={{
                   background: 'linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)'
               }}
          ></div>

        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
            <XAxis 
                type="number" 
                dataKey="hue" 
                name="Hue" 
                unit="°" 
                domain={[0, 360]} 
                stroke="#94a3b8"
                tick={{fill: '#64748b', fontSize: 12}}
            />
            <YAxis 
                type="number" 
                dataKey={yAxisMode} 
                name={yAxisMode === 'tone' ? 'Tone' : 'Chroma'}
                domain={yAxisMode === 'tone' ? [0, 100] : [0, 150]} 
                stroke="#94a3b8"
                tick={{fill: '#64748b', fontSize: 12}}
            />
            <ZAxis 
                type="number" 
                dataKey={yAxisMode === 'tone' ? 'chroma' : 'tone'} 
                range={[50, 400]} 
                name={yAxisMode === 'tone' ? 'Chroma' : 'Tone'} 
            />
            <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3', stroke: '#cbd5e1' }} />
            <Scatter name="Colors" data={colors}>
              {colors.map((entry, index) => (
                <Cell 
                    key={`cell-${index}`} 
                    fill={entry.hex} 
                    stroke={getContrastText(entry.hex) === '#000000' ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.2)'}
                    strokeWidth={1}
                />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
