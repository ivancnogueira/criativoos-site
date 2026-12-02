import React from "react";

export interface AnimatedCircularProgressBarProps {
  max?: number;
  min?: number;
  value?: number;
  gaugePrimaryColor?: string;
  gaugeSecondaryColor?: string;
  size?: number;
  strokeWidth?: number;
  className?: string;
}

/**
 * AnimatedCircularProgressBar - Componente de Progresso Circular Animado inspirado no MagicUI
 */
export const AnimatedCircularProgressBar: React.FC<AnimatedCircularProgressBarProps> = ({
  max = 100,
  min = 0,
  value = 0,
  gaugePrimaryColor = "#b9fc01",
  gaugeSecondaryColor = "rgba(255, 255, 255, 0.08)",
  size = 56,
  strokeWidth = 6,
  className = "",
}) => {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const clampedValue = Math.min(Math.max(value, min), max);
  const currentPercent = Math.round(((clampedValue - min) / (max - min)) * 100);
  const strokeDashoffset = circumference - (currentPercent / 100) * circumference;

  return (
    <div
      className={`animated-circular-gauge-wrapper ${className}`.trim()}
      style={{
        position: "relative",
        width: `${size}px`,
        height: `${size}px`,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        style={{
          transform: "rotate(-90deg)",
          transformOrigin: "50% 50%",
          overflow: "visible",
        }}
      >
        {/* Circulo de fundo */}
        <circle
          cx="50"
          cy="50"
          r={radius}
          strokeWidth={strokeWidth}
          stroke={gaugeSecondaryColor}
          fill="transparent"
        />
        {/* Circulo de preenchimento animado */}
        <circle
          cx="50"
          cy="50"
          r={radius}
          strokeWidth={strokeWidth}
          stroke={gaugePrimaryColor}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="transparent"
          style={{
            transition: "stroke-dashoffset 0.6s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.3s ease",
            filter: "drop-shadow(0 0 8px rgba(185, 252, 1, 0.45))",
          }}
        />
      </svg>
      {/* Texto central com porcentagem */}
      <div
        style={{
          position: "absolute",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 800,
          fontSize: `${Math.round(size * 0.26)}px`,
          color: "#f8fafc",
          letterSpacing: "-0.5px",
          fontFamily: '"JetBrains Mono", ui-sans-serif, system-ui, sans-serif',
        }}
      >
        <span>{currentPercent}%</span>
      </div>
    </div>
  );
};

export default AnimatedCircularProgressBar;
