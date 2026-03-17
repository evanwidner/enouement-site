export default function Loading() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "#1a1712",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
      }}
    >
      {/* Rotating ring */}
      <div
        style={{
          position: "relative",
          width: 120,
          height: 120,
          marginBottom: 32,
        }}
      >
        {/* Outer ring */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: "50%",
            animation: "enouementRotate 60s linear infinite",
          }}
        />

        {/* Arc progress */}
        <svg
          width="120"
          height="120"
          style={{
            position: "absolute",
            inset: 0,
            animation: "enouementRotate 8s linear infinite",
          }}
        >
          <circle
            cx="60"
            cy="60"
            r="58"
            fill="none"
            stroke="#b8945a"
            strokeWidth="1"
            strokeDasharray="377"
            strokeDashoffset="300"
            strokeLinecap="round"
            style={{
              filter: "drop-shadow(0 0 4px rgba(168,134,78,0.3))",
            }}
          />
        </svg>

        {/* Center lettering */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 30,
              fontWeight: 300,
              fontStyle: "italic",
              color: "#faf8f4",
              textShadow: "0 0 12px rgba(168,134,78,0.2)",
            }}
          >
            {"\u00c9"}
          </span>
        </div>
      </div>

      {/* Loading text */}
      <span
        style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: 9,
          letterSpacing: "0.35em",
          textTransform: "uppercase",
          color: "#7a7264",
          animation: "enouementAppear 1s ease both",
        }}
      >
        Loading
      </span>
    </div>
  );
}
