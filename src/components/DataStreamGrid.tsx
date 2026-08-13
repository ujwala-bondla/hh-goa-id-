import React from 'react';

export const DataStreamGrid: React.FC = () => {
  // Static deterministic beam offsets for high performance & clean design
  const horizontalStreams = [
    { top: '15%', delay: '0s', duration: '7s', label: '0x4F8A // DATA_IN', speed: '200%' },
    { top: '35%', delay: '2.5s', duration: '9s', label: 'GOA_NODE_01 :: ONLINE', speed: '200%' },
    { top: '65%', delay: '1s', duration: '8s', label: 'PKT_2026 [SYNC_OK]', speed: '200%' },
    { top: '85%', delay: '4s', duration: '10s', label: '15.2993°N // 74.1240°E', speed: '200%' },
  ];

  const verticalStreams = [
    { left: '12%', delay: '1.2s', duration: '8.5s', label: 'SYS_LOAD: 0.08' },
    { left: '38%', delay: '3.8s', duration: '11s', label: '01001000' },
    { left: '68%', delay: '0.5s', duration: '9.5s', label: 'STREAM_8942' },
    { left: '88%', delay: '2.0s', duration: '10.5s', label: 'GOA_NET // 100G' },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0 opacity-40">
      
      {/* Horizontal Data Streams */}
      {horizontalStreams.map((stream, idx) => (
        <div
          key={`h-${idx}`}
          className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-400/40 to-transparent"
          style={{ top: stream.top }}
        >
          <div
            className="absolute top-1/2 -translate-y-1/2 flex items-center gap-2 animate-data-stream-x"
            style={{
              animationDelay: stream.delay,
              animationDuration: stream.duration,
            }}
          >
            <div className="w-12 h-0.5 bg-amber-400 shadow-[0_0_12px_#f59e0b]" />
            <span className="text-[9px] font-mono font-bold text-amber-300/80 bg-black/80 px-1.5 py-0.5 rounded border border-amber-500/30 whitespace-nowrap shadow-sm">
              {stream.label}
            </span>
          </div>
        </div>
      ))}

      {/* Vertical Data Streams */}
      {verticalStreams.map((stream, idx) => (
        <div
          key={`v-${idx}`}
          className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-emerald-400/30 to-transparent"
          style={{ left: stream.left }}
        >
          <div
            className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-data-stream-y"
            style={{
              animationDelay: stream.delay,
              animationDuration: stream.duration,
            }}
          >
            <div className="w-0.5 h-12 bg-emerald-400 shadow-[0_0_12px_#10b981]" />
            <span className="text-[8px] font-mono text-emerald-400/70 bg-black/80 px-1 py-0.5 rounded border border-emerald-500/30 whitespace-nowrap">
              {stream.label}
            </span>
          </div>
        </div>
      ))}

      {/* Grid Intersection Data Nodes */}
      <div className="absolute top-[20%] left-[30%] w-2 h-2 rounded-full bg-amber-400/60 animate-ping" />
      <div className="absolute top-[60%] left-[70%] w-2 h-2 rounded-full bg-emerald-400/60 animate-ping" style={{ animationDelay: '2s' }} />
      <div className="absolute top-[80%] left-[20%] w-2 h-2 rounded-full bg-amber-400/50 animate-ping" style={{ animationDelay: '1s' }} />

    </div>
  );
};
