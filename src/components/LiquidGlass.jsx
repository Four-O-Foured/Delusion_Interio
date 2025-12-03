
export const LiquidGlass = () => (
  <svg width="0" height="0" style={{position: "absolute"}}>
    <defs>
      <filter id="glass-distortion" x="0%" y="0%" width="100%" height="100%">
        <feTurbulence 
          type="fractalNoise" 
          baseFrequency="0.012 0.012"
          numOctaves="2" 
          seed="92" 
          result="noise" 
        />
        <feGaussianBlur 
          in="noise" 
          stdDeviation="2" 
          result="blurred" 
        />
        <feDisplacementMap 
          in="SourceGraphic" 
          in2="blurred" 
          scale="85"
          xChannelSelector="R" 
          yChannelSelector="G" 
        />
      </filter>
    </defs>
  </svg>
);
