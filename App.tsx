import React, { useState } from 'react';
import { ColorInput } from './components/ColorInput';
import { View3D } from './components/View3D';
import { View2D } from './components/View2D';
import { HctColorData } from './utils/color';
import { Box, LayoutGrid } from 'lucide-react';
import { clsx } from 'clsx';

function App() {
  const [colors, setColors] = useState<HctColorData[]>([]);
  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');

  return (
    <div className="flex h-screen w-screen bg-slate-950 text-white overflow-hidden font-sans selection:bg-indigo-500/30">
      {/* Sidebar Input Area */}
      <ColorInput onColorsChange={setColors} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full relative">
        {/* Header / Toolbar */}
        <div className="h-16 border-b border-slate-800 bg-slate-900/80 backdrop-blur-sm flex items-center justify-between px-6 z-20 absolute top-0 left-0 right-0 w-full pointer-events-none">
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400 pointer-events-auto">
            HCT Visualizer
          </h1>
          
          <div className="flex bg-slate-800 p-1 rounded-lg border border-slate-700 pointer-events-auto">
             <button
                onClick={() => setViewMode('3d')}
                className={clsx(
                    "flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all duration-200",
                    viewMode === '3d' 
                        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/20" 
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-700"
                )}
             >
                <Box size={16} />
                <span>3D Space</span>
             </button>
             <button
                onClick={() => setViewMode('2d')}
                className={clsx(
                    "flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all duration-200",
                    viewMode === '2d' 
                        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/20" 
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-700"
                )}
             >
                <LayoutGrid size={16} />
                <span>2D Plane</span>
             </button>
          </div>
        </div>

        {/* Viewport */}
        <div className="flex-1 w-full h-full pt-16">
            {viewMode === '3d' ? (
                <View3D colors={colors} />
            ) : (
                <View2D colors={colors} />
            )}
        </div>
      </div>
    </div>
  );
}

export default App;
