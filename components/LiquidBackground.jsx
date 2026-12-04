// พื้นหลังด้านนอกกรอบหน้าเว็บ: น้ำเงินเข้ม + เส้นคลื่นเรืองแสง (วาดครั้งเดียว ไม่ขยับ ไม่กินเครื่อง)
const WAVES = [
  { d: "M-100 260 C 300 120, 620 420, 1000 260 S 1700 120, 2020 300", w: 2.2, o: 0.55 },
  { d: "M-100 340 C 320 210, 640 500, 1020 330 S 1720 200, 2020 380", w: 1.2, o: 0.35 },
  { d: "M-100 820 C 360 640, 760 980, 1180 780 S 1780 620, 2020 760", w: 2.4, o: 0.5 },
  { d: "M-100 900 C 380 730, 780 1060, 1200 860 S 1800 700, 2020 840", w: 1.2, o: 0.3 },
];

export default function LiquidBackground() {
  return (
    <div className="lg-bg" aria-hidden="true">
      <svg className="lg-waves" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="lg-wave-stroke" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#93c5fd" stopOpacity="0" />
            <stop offset="0.35" stopColor="#bfdbfe" stopOpacity="1" />
            <stop offset="0.7" stopColor="#60a5fa" stopOpacity="0.8" />
            <stop offset="1" stopColor="#93c5fd" stopOpacity="0" />
          </linearGradient>
          <filter id="lg-wave-glow" x="-10%" y="-50%" width="120%" height="200%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>
        {WAVES.map((w, i) => (
          <g key={i} opacity={w.o}>
            <path d={w.d} fill="none" stroke="url(#lg-wave-stroke)" strokeWidth={w.w * 3} filter="url(#lg-wave-glow)" />
            <path d={w.d} fill="none" stroke="url(#lg-wave-stroke)" strokeWidth={w.w} />
          </g>
        ))}
      </svg>
    </div>
  );
}
