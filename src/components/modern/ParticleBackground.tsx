type Dot = {
  id: number;
  left: number;
  top: number;
  delay: number;
  duration: number;
  size: number;
};

const dots: Dot[] = Array.from({ length: 75 }, (_, index) => ({
  id: index,
  left: (index * 37) % 100,
  top: (index * 61) % 100,
  delay: (index % 9) * -0.7,
  duration: 5 + (index % 6),
  size: 2 + (index % 3),
}));

export default function ParticleBackground() {
  return (
    <div className="particle-background" aria-hidden="true">
      {dots.map((dot) => (
        <span
          className="particle-dot"
          key={dot.id}
          style={{
            left: `${dot.left}%`,
            top: `${dot.top}%`,
            width: `${dot.size}px`,
            height: `${dot.size}px`,
            animationDelay: `${dot.delay}s`,
            animationDuration: `${dot.duration}s`,
          }}
        />
      ))}
    </div>
  );
}