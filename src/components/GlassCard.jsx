const GlassCard = (props) => {
  const { height, width, rounded, children, btnHeight, btnWidth, btnText, cstmCls } = props;
  
  

  const btnCls = `bg-white/10 border h-${btnHeight} w-${btnWidth} border-white/20 text-white rounded-lg
          cursor-pointer
          backdrop-blur
          transition
          hover:bg-white/20`;

  return (
    <div
      className={`relative w-${width} h-${height} rounded-${rounded}
    isolate shadow-[0px_6px_21px_2px_rgba(136,136,136,0.2)]
    cursor-pointer
    group ${cstmCls || ""}`}
    >
      {/* Overlay: before pseudo-element */}
      <div
        className={`
      absolute inset-0 z-0 rounded-${rounded}
      pointer-events-none
      `}
        style={{
          boxShadow: "inset 0 0 5px 0px rgba(255,255,255,0.3)",
          backgroundColor: "rgba(255,255,255,0)",
        }}
      />

      {/* Blur/Distortion: after pseudo-element as a real element for React */}
      <div
        className={`  absolute inset-0 -z-10 rounded-${rounded}
      pointer-events-none`}
        style={{
          backdropFilter: "blur(3px)",
          WebkitBackdropFilter: "blur(3px)",
          filter: "url(#glass-distortion)",
        }}
      />

      {/* Card Content */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full h-full text-center">
        {children}
        {btnHeight && btnWidth && (
          <button
            className={btnCls}
          >
            {btnText}
          </button>
        )}
      </div>
    </div>
  );
};

export default GlassCard;
