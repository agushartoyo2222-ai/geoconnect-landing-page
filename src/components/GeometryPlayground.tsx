import React, { useState, useMemo } from 'react';
import { TransformationType, TransformationParams } from '../types';
import { Sparkles, Sliders, CheckCircle, RefreshCw, Layers } from 'lucide-react';

interface Point {
  x: number;
  y: number;
  label: string;
}

const DEFAULT_POINTS: Point[] = [
  { x: 2, y: 3, label: 'A' },
  { x: 6, y: 3, label: 'B' },
  { x: 4, y: 7, label: 'C' }
];

const PRESETS = {
  triangle: [
    { x: 2, y: 2, label: 'A' },
    { x: 6, y: 2, label: 'B' },
    { x: 4, y: 6, label: 'C' }
  ],
  rectangle: [
    { x: 1, y: 1, label: 'A' },
    { x: 5, y: 1, label: 'B' },
    { x: 5, y: 4, label: 'C' },
    { x: 1, y: 4, label: 'D' }
  ],
  house: [
    { x: 2, y: 2, label: 'A' },
    { x: 6, y: 2, label: 'B' },
    { x: 6, y: 5, label: 'C' },
    { x: 4, y: 7, label: 'D' },
    { x: 2, y: 5, label: 'E' }
  ]
};

export default function GeometryPlayground() {
  const [selectedShape, setSelectedShape] = useState<keyof typeof PRESETS>('triangle');
  const [activeTransform, setActiveTransform] = useState<TransformationType>('translation');
  const [params, setParams] = useState<TransformationParams>({
    translationX: 3,
    translationY: 2,
    reflectionAxis: 'x',
    rotationAngle: 90,
    dilationScale: 1.5,
    dilationCenterX: 0,
    dilationCenterY: 0
  });

  // Base shape configuration
  const originalPoints = useMemo(() => PRESETS[selectedShape], [selectedShape]);

  // Helper to apply mathematical transformation
  const transformedPoints = useMemo((): Point[] => {
    return originalPoints.map(p => {
      let nx = p.x;
      let ny = p.y;

      switch (activeTransform) {
        case 'translation':
          nx = p.x + params.translationX;
          ny = p.y + params.translationY;
          break;

        case 'reflection':
          if (params.reflectionAxis === 'x') {
            ny = -p.y;
          } else if (params.reflectionAxis === 'y') {
            nx = -p.x;
          } else if (params.reflectionAxis === 'y=x') {
            nx = p.y;
            ny = p.x;
          } else if (params.reflectionAxis === 'y=-x') {
            nx = -p.y;
            ny = -p.x;
          }
          break;

        case 'rotation':
          // Rotate around (0,0) or center of shape? Let's rotate around origin (0,0) as standard in curricula, or allow offset. Let's do origin.
          const rad = (params.rotationAngle * Math.PI) / 180;
          nx = Math.round((p.x * Math.cos(rad) - p.y * Math.sin(rad)) * 100) / 100;
          ny = Math.round((p.x * Math.sin(rad) + p.y * Math.cos(rad)) * 100) / 100;
          break;

        case 'dilation':
          // $(x', y') = (cx + k(x-cx), cy + k(y-cy))$
          const k = params.dilationScale;
          const cx = params.dilationCenterX;
          const cy = params.dilationCenterY;
          nx = Math.round((cx + k * (p.x - cx)) * 100) / 100;
          ny = Math.round((cy + k * (p.y - cy)) * 100) / 100;
          break;
      }

      return {
        x: nx,
        y: ny,
        label: p.label + "'"
      };
    });
  }, [originalPoints, activeTransform, params]);

  // SVG grid calculations
  const width = 420;
  const height = 420;
  const gridSize = 20; // coordinates range from -10 to +10

  // Maps math coordinates (-10 to 10) to SVG pixel coordinates (0 to width)
  const toSvgX = (x: number) => {
    const scale = width / gridSize;
    return (x + gridSize / 2) * scale;
  };

  const toSvgY = (y: number) => {
    const scale = height / gridSize;
    // mathematics y is up, SVG y is down
    return (-y + gridSize / 2) * scale;
  };

  // Generate grid lines
  const gridLines = useMemo(() => {
    const lines = [];
    const scale = width / gridSize;
    for (let i = -10; i <= 10; i++) {
      if (i === 0) continue; // skip core axes
      const coord = (i + 10) * scale;
      // vertical grid lines
      lines.push(
        <line
          key={`v-${i}`}
          x1={coord}
          y1={0}
          x2={coord}
          y2={height}
          stroke="rgba(255, 255, 255, 0.05)"
          strokeWidth="1"
        />
      );
      // horizontal grid lines
      lines.push(
        <line
          key={`h-${i}`}
          x1={0}
          y1={coord}
          x2={width}
          y2={coord}
          stroke="rgba(255, 255, 255, 0.05)"
          strokeWidth="1"
        />
      );
    }
    return lines;
  }, []);

  const shapePathString = (pts: Point[]) => {
    return pts.map((p, index) => `${index === 0 ? 'M' : 'L'} ${toSvgX(p.x)} ${toSvgY(p.y)}`).join(' ') + ' Z';
  };

  const updateParam = (key: keyof TransformationParams, value: any) => {
    setParams(prev => ({ ...prev, [key]: value }));
  };

  const resetParams = () => {
    setParams({
      translationX: 3,
      translationY: 2,
      reflectionAxis: 'x',
      rotationAngle: 90,
      dilationScale: 1.5,
      dilationCenterX: 0,
      dilationCenterY: 0
    });
  };

  // Formulate matrix or formula string
  const formulaExplanation = useMemo(() => {
    switch (activeTransform) {
      case 'translation':
        return {
          header: 'Translasi T(dx, dy)',
          text: `Objek digeser sejauh dx ke arah horizontal dan dy ke arah vertikal.`,
          formula: `P(x, y) ➔ P'(x + dx, y + dy)`,
          calc: `P(x, y) ➔ P'(x + ${params.translationX}, y + ${params.translationY})`
        };
      case 'reflection':
        let axisTxt = '';
        let formulaTxt = '';
        let demoTxt = '';
        if (params.reflectionAxis === 'x') {
          axisTxt = 'Sumbu X';
          formulaTxt = `(x, -y)`;
          demoTxt = `P(x, y) ➔ P'(x, -y)`;
        } else if (params.reflectionAxis === 'y') {
          axisTxt = 'Sumbu Y';
          formulaTxt = `(-x, y)`;
          demoTxt = `P(x, y) ➔ P'(-x, y)`;
        } else if (params.reflectionAxis === 'y=x') {
          axisTxt = 'Garis y = x';
          formulaTxt = `(y, x)`;
          demoTxt = `P(x, y) ➔ P'(y, x)`;
        } else if (params.reflectionAxis === 'y=-x') {
          axisTxt = 'Garis y = -x';
          formulaTxt = `(-y, -x)`;
          demoTxt = `P(x, y) ➔ P'(-y, -x)`;
        }
        return {
          header: `Refleksi terhadap ${axisTxt}`,
          text: `Objek dicerminkan tegak lurus melewati cermin sumbu atau garis yang ditentukan.`,
          formula: `P(x, y) ➔ P'${formulaTxt}`,
          calc: demoTxt
        };
      case 'rotation':
        return {
          header: `Rotasi R[O, ${params.rotationAngle}°]`,
          text: `Objek diputar sejauh θ derajat berlawanan arah jarum jam dengan pusat O(0,0).`,
          formula: `x' = x cos θ - y sin θ  |  y' = x sin θ + y cos θ`,
          calc: `x' = x cos(${params.rotationAngle}°) - y sin(${params.rotationAngle}°)`
        };
      case 'dilation':
        return {
          header: `Dilatasi [P(${params.dilationCenterX}, ${params.dilationCenterY}), k = ${params.dilationScale}]`,
          text: `Objek diperbesar/diperkecil sebesar faktor skala k dari titik pusat tertentu.`,
          formula: `P(x, y) ➔ P'(cx + k(x-cx), cy + k(y-cy))`,
          calc: `P(x, y) ➔ P'(${params.dilationCenterX} + ${params.dilationScale}(x-${params.dilationCenterX}), ${params.dilationCenterY} + ${params.dilationScale}(y-${params.dilationCenterY}))`
        };
    }
  }, [activeTransform, params]);

  return (
    <div className="p-1 sm:p-4 rounded-3xl bg-slate-900/60 border border-slate-800 backdrop-blur-xl shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-lg">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-white text-base">Modul Geometri Interaktif</h3>
            <p className="text-xs text-slate-400">Manipulasi real-time pemicu nalar spasial</p>
          </div>
        </div>

        {/* Shape presets selector */}
        <div className="flex bg-slate-950/60 p-1 rounded-xl border border-slate-800/80">
          {(['triangle', 'rectangle', 'house'] as const).map(shape => (
            <button
              key={shape}
              onClick={() => setSelectedShape(shape)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                selectedShape === shape
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {shape === 'triangle' ? 'Segitiga' : shape === 'rectangle' ? 'Persegi' : 'Rumah'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Coordinates SVG Grid Visualizer */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center p-3 bg-slate-950/85 rounded-2xl border border-indigo-950/40 relative overflow-hidden">
          <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2 py-1 rounded bg-slate-900/80 border border-slate-800 text-[10px] font-semibold text-slate-300">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            Asal (Segitiga Biru)
          </div>
          <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2 py-1 rounded bg-slate-900/80 border border-slate-800 text-[10px] font-semibold text-slate-300">
            <span className="w-2 h-2 rounded-full bg-fuchsia-500"></span>
            Bayangan (Fuchsia)
          </div>

          <svg
            width="100%"
            height="100%"
            viewBox={`0 0 ${width} ${height}`}
            className="w-full max-w-[420px] aspect-square rounded-lg bg-slate-950/90"
            id="geometry-grid"
          >
            {/* Background grids */}
            {gridLines}

            {/* Main Axis X */}
            <line
              x1={0}
              y1={height / 2}
              x2={width}
              y2={height / 2}
              stroke="rgba(255, 255, 255, 0.25)"
              strokeWidth="2"
            />
            {/* Main Axis Y */}
            <line
              x1={width / 2}
              y1={0}
              x2={width / 2}
              y2={height}
              stroke="rgba(255, 255, 255, 0.25)"
              strokeWidth="2"
            />

            {/* X-axis indicators */}
            <text x={width - 15} y={height / 2 + 15} fill="rgba(255, 255, 255, 0.6)" fontSize="10" fontFamily="monospace">x</text>
            {/* Y-axis indicators */}
            <text x={width / 2 + 8} y={15} fill="rgba(255, 255, 255, 0.6)" fontSize="10" fontFamily="monospace">y</text>

            {/* Core numbers for major ticks */}
            <text x={toSvgX(-5)} y={toSvgY(0) + 14} fill="rgba(255,255,255,0.4)" fontSize="8" textAnchor="middle">-5</text>
            <text x={toSvgX(5)} y={toSvgY(0) + 14} fill="rgba(255,255,255,0.4)" fontSize="8" textAnchor="middle">5</text>
            <text x={toSvgX(0) - 10} y={toSvgY(5) + 3} fill="rgba(255,255,255,0.4)" fontSize="8" textAnchor="end">5</text>
            <text x={toSvgX(0) - 10} y={toSvgY(-5) + 3} fill="rgba(255,255,255,0.4)" fontSize="8" textAnchor="end">-5</text>
            <text x={toSvgX(0) - 8} y={toSvgY(0) + 12} fill="rgba(255,255,255,0.4)" fontSize="8" textAnchor="end">0</text>

            {/* Diagonal line y=x or y=-x for reference during reflection */}
            {activeTransform === 'reflection' && params.reflectionAxis === 'y=x' && (
              <line
                x1={0}
                y1={height}
                x2={width}
                y2={0}
                stroke="#e11d48"
                strokeWidth="1.5"
                strokeDasharray="4,4"
              />
            )}
            {activeTransform === 'reflection' && params.reflectionAxis === 'y=-x' && (
              <line
                x1={0}
                y1={0}
                x2={width}
                y2={height}
                stroke="#e11d48"
                strokeWidth="1.5"
                strokeDasharray="4,4"
              />
            )}

            {/* Projection Connection Lines from Original to Transformed Points */}
            {originalPoints.map((pt, index) => {
              const transPt = transformedPoints[index];
              if (!transPt) return null;
              return (
                <line
                  key={`line-conn-${index}`}
                  x1={toSvgX(pt.x)}
                  y1={toSvgY(pt.y)}
                  x2={toSvgX(transPt.x)}
                  y2={toSvgY(transPt.y)}
                  stroke="rgba(168, 85, 247, 0.4)"
                  strokeWidth="1.2"
                  strokeDasharray="3,3"
                />
              );
            })}

            {/* Original Shape (Blue) */}
            <path
              d={shapePathString(originalPoints)}
              fill="rgba(59, 130, 246, 0.15)"
              stroke="#3b82f6"
              strokeWidth="2.5"
            />

            {/* Transformed Shape (Fuchsia/Purple) */}
            <path
              d={shapePathString(transformedPoints)}
              fill="rgba(217, 70, 239, 0.2)"
              stroke="#d946ef"
              strokeWidth="2.5"
              strokeDasharray="1,0"
            />

            {/* Points Labels for Original Shape */}
            {originalPoints.map((pt, index) => (
              <g key={`orig-g-${index}`}>
                <circle cx={toSvgX(pt.x)} cy={toSvgY(pt.y)} r="5" fill="#3b82f6" stroke="#ffffff" strokeWidth="1.5" />
                <text
                  x={toSvgX(pt.x)}
                  y={toSvgY(pt.y) - 10}
                  fill="#ffffff"
                  fontSize="11"
                  fontWeight="bold"
                  textAnchor="middle"
                  className="font-sans filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
                >
                  {pt.label}({pt.x},{pt.y})
                </text>
              </g>
            ))}

            {/* Points Labels for Transformed Shape */}
            {transformedPoints.map((pt, index) => (
              <g key={`trans-g-${index}`}>
                <circle cx={toSvgX(pt.x)} cy={toSvgY(pt.y)} r="5" fill="#d946ef" stroke="#ffffff" strokeWidth="1.5" />
                <text
                  x={toSvgX(pt.x)}
                  y={toSvgY(pt.y) + 16}
                  fill="#f472b6"
                  fontSize="11"
                  fontWeight="bold"
                  textAnchor="middle"
                  className="font-sans filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
                >
                  {pt.label}({pt.x},{pt.y})
                </text>
              </g>
            ))}

            {/* Dilation center projection */}
            {activeTransform === 'dilation' && (
              <g>
                <circle
                  cx={toSvgX(params.dilationCenterX)}
                  cy={toSvgY(params.dilationCenterY)}
                  r="6"
                  fill="#f59e0b"
                  stroke="#ffffff"
                  strokeWidth="2"
                />
                <text
                  x={toSvgX(params.dilationCenterX) + 10}
                  y={toSvgY(params.dilationCenterY) - 5}
                  fill="#e5e7eb"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  Pusat ({params.dilationCenterX},{params.dilationCenterY})
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* Right Column: Dynamic Controller Controls */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div className="space-y-4">
            {/* Select Transformation Mode Links */}
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'translation', name: '✏️ Translasi' },
                { id: 'reflection', name: '🪞 Refleksi' },
                { id: 'rotation', name: '🔄 Rotasi' },
                { id: 'dilation', name: '🔎 Dilatasi' }
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTransform(item.id as TransformationType);
                  }}
                  className={`py-2 px-3 text-xs font-semibold rounded-xl text-left border transition-all ${
                    activeTransform === item.id
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 border-indigo-500 text-white shadow-lg'
                      : 'bg-slate-900/40 border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800/40'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>

            {/* Active Param Sliders/Controls */}
            <div className="p-4 rounded-2xl bg-slate-950/50 border border-slate-800/80 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-indigo-400 tracking-wide uppercase">
                  Atur Parameter
                </span>
                <button
                  onClick={resetParams}
                  className="flex items-center gap-1 text-[10px] text-slate-400 hover:text-white transition"
                >
                  <RefreshCw className="w-3 h-3" /> Reset
                </button>
              </div>

              {/* TRANSLASI CONTROLLER */}
              {activeTransform === 'translation' && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-slate-300">
                      <span>Pergeseran Horizontal (dx)</span>
                      <span className="font-mono text-blue-400 font-bold">
                        {params.translationX > 0 ? `+${params.translationX}` : params.translationX}
                      </span>
                    </div>
                    <input
                      type="range"
                      min="-8"
                      max="8"
                      step="1"
                      value={params.translationX}
                      onChange={e => updateParam('translationX', parseInt(e.target.value))}
                      className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-slate-300">
                      <span>Pergeseran Vertikal (dy)</span>
                      <span className="font-mono text-blue-400 font-bold">
                        {params.translationY > 0 ? `+${params.translationY}` : params.translationY}
                      </span>
                    </div>
                    <input
                      type="range"
                      min="-8"
                      max="8"
                      step="1"
                      value={params.translationY}
                      onChange={e => updateParam('translationY', parseInt(e.target.value))}
                      className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>
                </div>
              )}

              {/* REFLEKSI CONTROLLER */}
              {activeTransform === 'reflection' && (
                <div className="space-y-3">
                  <span className="text-xs text-slate-400 block -mb-1">Pilih Garis Cermin/Reflektor:</span>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'x', label: 'Sumbu X (y=0)' },
                      { id: 'y', label: 'Sumbu Y (x=0)' },
                      { id: 'y=x', label: 'Garis y = x' },
                      { id: 'y=-x', label: 'Garis y = -x' }
                    ].map(axis => (
                      <button
                        key={axis.id}
                        onClick={() => updateParam('reflectionAxis', axis.id)}
                        className={`py-2 px-2.5 text-xs rounded-xl border transition text-center ${
                          params.reflectionAxis === axis.id
                            ? 'bg-pink-900/30 border-pink-500 text-pink-300 font-medium'
                            : 'bg-slate-900/40 border-slate-800/80 text-slate-400 hover:text-white'
                        }`}
                      >
                        {axis.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* ROTASI CONTROLLER */}
              {activeTransform === 'rotation' && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-slate-300">
                      <span>Sudut Putar (θ derajat)</span>
                      <span className="font-mono text-rose-400 font-bold">
                        {params.rotationAngle}°
                      </span>
                    </div>
                    <input
                      type="range"
                      min="-360"
                      max="360"
                      step="45"
                      value={params.rotationAngle}
                      onChange={e => updateParam('rotationAngle', parseInt(e.target.value))}
                      className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-500"
                    />
                    <span className="text-[10px] text-slate-500 block text-right mt-1">
                      Meningkat 45° searah/berlawanan jarum jam
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-1">
                    {[-180, -90, 90, 180].map(deg => (
                      <button
                        key={deg}
                        onClick={() => updateParam('rotationAngle', deg)}
                        className="py-1 text-[10px] font-mono rounded bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700"
                      >
                        {deg > 0 ? `+${deg}°` : `${deg}°`}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* DILATASI CONTROLLER */}
              {activeTransform === 'dilation' && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-slate-300">
                      <span>Faktor Skala (k)</span>
                      <span className="font-mono text-amber-500 font-bold">
                        {params.dilationScale}x
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0.25"
                      max="2.5"
                      step="0.25"
                      value={params.dilationScale}
                      onChange={e => updateParam('dilationScale', parseFloat(e.target.value))}
                      className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                    />
                  </div>

                  {/* Dilation Coordinates Center */}
                  <div className="space-y-1.5">
                    <span className="text-xs text-slate-400">Pusat Dilatasi P(x, y)</span>
                    <div className="flex gap-2">
                      <div className="flex-1 flex items-center bg-slate-900 p-1.5 rounded-lg border border-slate-800">
                        <span className="text-[10px] font-mono text-slate-500 mr-2">X:</span>
                        <input
                          type="number"
                          min="-5"
                          max="5"
                          value={params.dilationCenterX}
                          onChange={e => updateParam('dilationCenterX', parseInt(e.target.value) || 0)}
                          className="w-full bg-transparent border-none text-xs text-white focus:outline-none focus:ring-0 font-mono"
                        />
                      </div>
                      <div className="flex-1 flex items-center bg-slate-900 p-1.5 rounded-lg border border-slate-800">
                        <span className="text-[10px] font-mono text-slate-500 mr-2">Y:</span>
                        <input
                          type="number"
                          min="-5"
                          max="5"
                          value={params.dilationCenterY}
                          onChange={e => updateParam('dilationCenterY', parseInt(e.target.value) || 0)}
                          className="w-full bg-transparent border-none text-xs text-white focus:outline-none focus:ring-0 font-mono"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mathematical formulas / Matrix display card */}
          <div className="mt-4 p-4 rounded-2xl bg-indigo-950/20 border border-indigo-900/30">
            <div className="flex items-center gap-1.5 mb-2">
              <CheckCircle className="w-4 h-4 text-indigo-400" />
              <span className="text-xs font-semibold text-indigo-200">
                Sistematika & Formula Matematis
              </span>
            </div>
            <p className="text-xs text-slate-300 font-medium">{formulaExplanation.header}</p>
            <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{formulaExplanation.text}</p>

            <div className="mt-2.5 p-2 bg-slate-950/80 rounded-lg border border-slate-800 font-mono text-xs text-center">
              <div className="text-[10px] text-slate-500 tracking-wider">RUMUS UMUM</div>
              <div className="text-blue-400 font-bold my-1 text-[11px] overflow-x-auto whitespace-nowrap">
                {formulaExplanation.formula}
              </div>
              <div className="text-[10px] text-slate-500 border-t border-slate-900 pt-1 mt-1">
                KASUS AKTIF
              </div>
              <div className="text-pink-400 font-semibold text-[11px] overflow-x-auto whitespace-nowrap">
                {formulaExplanation.calc}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
