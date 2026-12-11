import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";

export const AnimeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progress = interpolate(
    frame,
    [0, durationInFrames],
    [0, 1]
  );

  const petals = Array.from({ length: 35 }, (_, i) => ({
    left: (i * 37) % 100,
    delay: (i * 13) % 100,
    size: 5 + (i % 5),
  }));

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(#101735 0%, #35345e 55%, #11152b 100%)",
        overflow: "hidden",
      }}
    >
      {/* Moon */}
      <div
        style={{
          position: "absolute",
          top: "12%",
          right: "17%",
          width: 150,
          height: 150,
          borderRadius: "50%",
          background: "#fff0cf",
          boxShadow: "0 0 70px #ffe8b0",
        }}
      />

      {/* Stars */}
      {Array.from({ length: 50 }, (_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: `${(i * 19) % 65}%`,
            left: `${(i * 31) % 100}%`,
            width: 3,
            height: 3,
            borderRadius: "50%",
            background: "white",
            opacity: 0.4 + Math.sin(frame * 0.05 + i) * 0.3,
          }}
        />
      ))}

      {/* Torii Gate */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "48%",
          transform: "translateX(-50%)",
          width: 330,
          height: 300,
        }}
      >
        <div style={{
          position: "absolute",
          top: 35,
          left: 0,
          width: 330,
          height: 24,
          background: "#bd3c55",
          borderRadius: 8,
        }} />
        <div style={{
          position: "absolute",
          top: 70,
          left: 20,
          width: 290,
          height: 15,
          background: "#8f2946",
        }} />
        {[35, 270].map((x) => (
          <div
            key={x}
            style={{
              position: "absolute",
              left: x,
              top: 45,
              width: 25,
              height: 230,
              background: "#b83250",
              boxShadow: "5px 0 12px #090b20",
            }}
          />
        ))}
      </div>

      {/* Path */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: "20%",
          width: "60%",
          height: "35%",
          background:
            "linear-gradient(90deg, #25213b, #55506b, #25213b)",
          clipPath: "polygon(42% 0, 58% 0, 100% 100%, 0 100%)",
        }}
      />

      {/* Falling Sakura Petals */}
      {petals.map((petal, i) => {
        const y = ((frame * 2 + petal.delay * 8) % 2100) - 100;

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              top: y,
              left: `${petal.left}%`,
              width: petal.size,
              height: petal.size * 1.5,
              borderRadius: "70% 20% 70% 20%",
              background: "#ffb8d0",
              transform: `rotate(${frame * 3 + i * 30}deg)`,
              opacity: 0.8,
            }}
          />
        );
      })}

      {/* Title */}
      <div
        style={{
          position: "absolute",
          bottom: 100,
          width: "100%",
          textAlign: "center",
          color: "#ffe6b8",
          fontSize: 58,
          fontWeight: "bold",
          letterSpacing: 8,
          opacity: interpolate(
            frame,
            [0, 40, 100],
            [0, 1, 1],
            { extrapolateRight: "clamp" }
          ),
          textShadow: "0 0 25px #ffb6c8",
        }}
      >
        MOONLIT PATH
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 55,
          width: "100%",
          textAlign: "center",
          color: "#ffffff",
          fontSize: 24,
          letterSpacing: 4,
        }}
      >
        A JOURNEY BEGINS
      </div>
    </AbsoluteFill>
  );
};
