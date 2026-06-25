import oceanBg from "../assets/ocean-bg.jpg";

const Fish = ({
  delay,
  duration,
  top,
  reverse = false,
  size = 40,
  color = "#0ea5e9",
}: {
  delay: number;
  duration: number;
  top: string;
  reverse?: boolean;
  size?: number;
  color?: string;
}) => (
  <svg
    aria-hidden
    viewBox="0 0 64 32"
    width={size}
    height={size / 2}
    style={{
      position: "absolute",
      top,
      left: 0,
      animation: `${reverse ? "swim-reverse" : "swim"} ${duration}s linear ${delay}s infinite`,
      filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.15))",
    }}
  >
    <path
      d="M2 16 Q12 4 30 8 Q48 12 56 16 Q48 20 30 24 Q12 28 2 16 Z"
      fill={color}
      opacity="0.85"
    />
    <path d="M56 16 L64 8 L62 16 L64 24 Z" fill={color} opacity="0.85" />
    <circle cx="14" cy="14" r="1.5" fill="#fff" />
  </svg>
);

const Bubble = ({ left, delay, size, duration }: { left: string; delay: number; size: number; duration: number }) => (
  <span
    aria-hidden
    style={{
      position: "absolute",
      bottom: "-20px",
      left,
      width: size,
      height: size,
      borderRadius: "50%",
      background: "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.9), rgba(255,255,255,0.2))",
      animation: `bubble ${duration}s linear ${delay}s infinite`,
    }}
  />
);

export function FishBackground({ withImage = false, opacity = 0.25 }: { withImage?: boolean; opacity?: number }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ zIndex: 0 }}
    >
      {withImage && (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${oceanBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.4,
          }}
        />
      )}
      <div style={{ opacity }}>
        <Fish delay={0} duration={22} top="15%" size={60} color="#0ea5e9" />
        <Fish delay={4} duration={28} top="35%" size={45} color="#06b6d4" reverse />
        <Fish delay={8} duration={24} top="60%" size={70} color="#0284c7" />
        <Fish delay={2} duration={30} top="78%" size={38} color="#22d3ee" reverse />
        <Fish delay={12} duration={26} top="88%" size={50} color="#0ea5e9" />
      </div>
      <Bubble left="10%" delay={0} size={14} duration={10} />
      <Bubble left="25%" delay={3} size={8} duration={12} />
      <Bubble left="45%" delay={6} size={18} duration={9} />
      <Bubble left="70%" delay={2} size={10} duration={11} />
      <Bubble left="85%" delay={5} size={14} duration={13} />
    </div>
  );
}