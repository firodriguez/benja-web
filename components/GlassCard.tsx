import React from 'react';

interface GlassCardProps {
    children: React.ReactNode;
    className?: string;
    hoverEffect?: boolean;
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', hoverEffect = true }) => {
    return (
        <div className={`
      relative overflow-hidden
      backdrop-blur-xl bg-white/40 border border-white/30
      shadow-[0_8px_32px_0_rgba(31,38,135,0.07)]
      rounded-2xl
      ${hoverEffect ? 'transition-all duration-300 hover:bg-white/50 hover:border-white/50 hover:shadow-xl hover:-translate-y-1' : ''}
      ${className}
    `}>
            {/* Subtle shine effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none"></div>
            <div className="relative z-10 h-full">
                {children}
            </div>
        </div>
    );
};

export default GlassCard;
