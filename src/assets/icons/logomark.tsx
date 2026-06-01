type LogoMarkProps = {
  size?: number;
};

export function LogoMark({ size = 40 }: LogoMarkProps) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 12,
        background: "#6d4ee0",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        flexShrink: 0,
        boxShadow: "0 4px 12px rgba(109, 78, 224, 0.35)",
      }}
    >
      <svg
        width={size * 0.55}
        height={size * 0.55}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <path
          d="M14 14h3v3M20 14v.01M14 20h.01M17 20h.01M20 17v4"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}
