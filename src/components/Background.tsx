import { motion } from "motion/react";

export function Background() {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-bg-darker">
      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 1) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />
      
      {/* Glowing Blobs */}
      <div 
        className="absolute top-[20%] left-[-10%] w-[800px] h-[800px] rounded-full pointer-events-none opacity-50"
        style={{ background: 'radial-gradient(circle, rgba(176, 38, 255, 0.15) 0%, transparent 60%)' }}
      />
      <div 
        className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full pointer-events-none opacity-50"
        style={{ background: 'radial-gradient(circle, rgba(0, 148, 255, 0.15) 0%, transparent 60%)' }}
      />
      <div 
        className="absolute bottom-[-10%] left-[20%] w-[500px] h-[500px] rounded-full pointer-events-none opacity-50" 
        style={{ background: 'radial-gradient(circle, rgba(255, 41, 117, 0.15) 0%, transparent 60%)' }}
      />
    </div>
  );
}
